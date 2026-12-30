import { useEffect, useRef, useState } from 'react';
import { Link, useBlocker, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, GitMerge, Send, Sparkles, Trash2, Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/Card';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { formatDateTime } from '@/lib/format';
import type { ReleaseNote, ReleaseNoteInput } from '@/services/release-notes/release-notes.types';
import { NoteFormFields } from './components/NoteFormFields';
import { PhonePreview } from './components/PhonePreview';
import { useReleaseNote, useReleaseNoteActions } from './hooks/useReleaseNotes';
import { errorsOf, inputOf, sameNote } from './release-note-form';
import { AUDIENCES, EMPTY_NOTE, labelsOf, pullRequestLabel } from './release-notes.constants';

type Confirming = 'publish' | 'unpublish' | 'delete' | null;

function Editor({ saved }: { saved: ReleaseNote | null }) {
  const navigate = useNavigate();
  const { save, publish, unpublish, remove } = useReleaseNoteActions();
  const initial = saved ? inputOf(saved) : EMPTY_NOTE;
  const [note, setNote] = useState<ReleaseNoteInput>(initial);
  const [showErrors, setShowErrors] = useState(false);
  const [confirming, setConfirming] = useState<Confirming>(null);

  const errors = errorsOf(note);
  const valid = Object.keys(errors).length === 0;
  const dirty = !sameNote(note, initial);
  const published = !!saved?.publishedAt;
  const busy = save.isPending || publish.isPending || unpublish.isPending || remove.isPending;

  // Salir con cambios sin guardar pregunta primero; al guardar o borrar, no.
  const leaving = useRef(false);
  const blocker = useBlocker(() => dirty && !leaving.current);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const leaveTo = (path: string) => {
    leaving.current = true;
    navigate(path, { replace: true });
  };

  const checked = () => {
    setShowErrors(true);
    if (!valid) toast.error('Falta completar algunos datos');
    return valid;
  };

  /** Guarda lo escrito. Null si falló: el aviso ya salió. */
  const saveNote = async () => {
    try {
      const result = await save.mutateAsync({ id: saved?.id ?? null, note });
      setNote(inputOf(result));
      return result;
    } catch {
      return null;
    }
  };

  const handleSave = async () => {
    if (!checked()) return;
    const result = await saveNote();
    if (!result) return;
    toast.success(published ? 'Cambios guardados' : 'Borrador guardado');
    if (!saved) leaveTo(`/release-notes/${result.id}`);
  };

  const handlePublish = async () => {
    const draft = dirty || !saved ? await saveNote() : saved;
    setConfirming(null);
    if (!draft) return;
    const done = await publish.mutateAsync(draft.id).catch(() => null);
    if (done) toast.success('Novedad publicada');
    // Si solo falló publicar, el borrador ya existe: se sigue desde ahí
    if (done) leaveTo('/release-notes');
    else if (!saved) leaveTo(`/release-notes/${draft.id}`);
  };

  const handleUnpublish = async () => {
    if (!saved) return;
    const done = await unpublish.mutateAsync(saved.id).catch(() => null);
    setConfirming(null);
    if (done) toast.success('Retirada: volvió a borrador');
  };

  const handleDelete = async () => {
    if (!saved) return;
    const done = await remove.mutateAsync(saved.id).catch(() => null);
    setConfirming(null);
    if (done) leaveTo('/release-notes');
  };

  return (
    <div className="space-y-5 pb-24 lg:pb-0">
      <div>
        <Link to="/release-notes" className="inline-flex h-11 items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text">
          <ArrowLeft size={16} /> Novedades
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-text">{saved ? 'Editar novedad' : 'Nueva novedad'}</h1>
          <Badge tone={published ? 'success' : 'neutral'} dot size="md">{published ? 'Publicada' : 'Borrador'}</Badge>
        </div>
        {saved?.publishedAt && (
          <p className="mt-1 text-sm text-text-secondary">
            Desde el {formatDateTime(saved.publishedAt)} · La {saved.readCount === 1 ? 'vio 1 persona' : `vieron ${saved.readCount} personas`}
          </p>
        )}
        {saved && saved.sources.length > 0 && (
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-text-secondary">
            <GitMerge size={15} /> Creada desde GitHub:
            {saved.sources.map((url) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-medium text-primary-hover hover:underline">
                {pullRequestLabel(url)}
              </a>
            ))}
          </p>
        )}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <NoteFormFields note={note} errors={showErrors ? errors : {}} onChange={(changes) => setNote((prev) => ({ ...prev, ...changes }))} />

        <aside className="space-y-4 lg:sticky lg:top-4">
          <p className="text-center text-sm font-semibold text-text-secondary">Así la verán</p>
          <PhonePreview note={note} />
          <div className="hidden lg:block">{renderActions('flex flex-col gap-2')}</div>
          {saved && (
            <button
              type="button"
              disabled={busy}
              onClick={() => setConfirming(published ? 'unpublish' : 'delete')}
              className="mx-auto flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:opacity-50"
            >
              {published ? <><Undo2 size={16} /> Retirar</> : <><Trash2 size={16} /> Borrar borrador</>}
            </button>
          )}
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        {renderActions('flex flex-row-reverse gap-2 [&>*]:flex-1')}
      </div>

      <ConfirmDialog
        open={confirming === 'publish'}
        onClose={() => setConfirming(null)}
        onConfirm={handlePublish}
        loading={busy}
        title="¿Publicar esta novedad?"
        description={`Desde ya la verán: ${labelsOf(AUDIENCES, note.audiences).join(', ')}.`}
        confirmLabel="Publicar"
      />
      <ConfirmDialog
        open={confirming === 'unpublish'}
        onClose={() => setConfirming(null)}
        onConfirm={handleUnpublish}
        loading={busy}
        danger
        title="¿Retirar esta novedad?"
        description="Los clubes dejan de verla y vuelve a borrador. Si la publicas de nuevo, no se le repite a quien ya la leyó."
        confirmLabel="Retirar"
      />
      <ConfirmDialog
        open={confirming === 'delete'}
        onClose={() => setConfirming(null)}
        onConfirm={handleDelete}
        loading={busy}
        danger
        title="¿Borrar este borrador?"
        description={`Se borra "${saved?.title ?? ''}". No se puede deshacer.`}
        confirmLabel="Borrar"
      />
      <ConfirmDialog
        open={blocker.state === 'blocked'}
        onClose={() => blocker.reset?.()}
        onConfirm={() => blocker.proceed?.()}
        danger
        title="¿Salir sin guardar?"
        description="Se pierde lo que cambiaste."
        confirmLabel="Salir sin guardar"
      />
    </div>
  );

  function renderActions(className: string) {
    return (
      <div className={className}>
        {!published && (
          <Button type="button" disabled={busy} onClick={() => checked() && setConfirming('publish')} className="h-12 gap-2 rounded-xl">
            <Send size={16} /> Publicar
          </Button>
        )}
        <Button
          type="button"
          variant={published ? 'default' : 'outline'}
          disabled={busy || !dirty}
          isLoading={save.isPending && !confirming}
          onClick={handleSave}
          className="h-12 rounded-xl"
        >
          {published ? 'Guardar cambios' : 'Guardar borrador'}
        </Button>
      </div>
    );
  }
}

export function ReleaseNoteEditorPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useReleaseNote(id);

  if (id && isLoading) return <div className="h-96 animate-pulse rounded-2xl bg-border/40" />;
  if (id && (isError || !data)) {
    return (
      <div className="space-y-3">
        <EmptyState icon={<Sparkles size={22} />} title="No encontramos esta novedad" description="Puede que la hayan borrado." />
        <Link to="/release-notes" className="block text-center text-sm font-semibold text-primary-hover">Volver a Novedades</Link>
      </div>
    );
  }
  return <Editor key={id ?? 'new'} saved={data ?? null} />;
}

import { Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { ReleaseNoteInput } from '@/services/release-notes/release-notes.types';
import { DEFAULT_ACTION_LABEL, kindOf } from '../release-notes.constants';

/** Cómo la verá el club en el celular, mientras se escribe. */
export function PhonePreview({ note }: { note: ReleaseNoteInput }) {
  const kind = kindOf(note.kind);
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[2.25rem] border-[6px] border-sidebar bg-slate-100 p-3 shadow-xl">
      <p className="px-1 pb-3 pt-2 text-lg font-bold text-slate-900">Novedades</p>
      <article className="overflow-hidden rounded-3xl bg-white shadow-sm">
        {note.imageUrl ? (
          <img src={note.imageUrl} alt="" className="aspect-video w-full object-cover" />
        ) : (
          <div className="flex aspect-[3/1] items-center justify-center bg-primary-light text-primary-hover">
            <Sparkles size={26} />
          </div>
        )}
        <div className="p-4">
          <Badge tone={kind.tone}>{kind.label}</Badge>
          <p className="mt-2 break-words text-base font-bold leading-snug text-slate-900">{note.title.trim() || 'Título de la novedad'}</p>
          <p className="mt-1 whitespace-pre-line break-words text-sm text-slate-600">
            {note.body.trim() || 'Aquí se cuenta qué cambió y para qué sirve.'}
          </p>
          {note.actionTarget && (
            <span className="mt-4 flex h-11 items-center justify-center rounded-xl bg-[#1f754a] text-sm font-bold text-white">
              {note.actionLabel?.trim() || DEFAULT_ACTION_LABEL}
            </span>
          )}
        </div>
      </article>
    </div>
  );
}

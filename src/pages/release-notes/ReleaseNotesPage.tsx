import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/Card';
import { Pagination } from '@/components/ui/Pagination';
import { cn } from '@/lib/utils';
import type { ReleaseNoteStatus } from '@/services/release-notes/release-notes.types';
import { ReleaseNoteCard } from './components/ReleaseNoteCard';
import { useReleaseNotes } from './hooks/useReleaseNotes';

const FILTERS: { value?: ReleaseNoteStatus; label: string }[] = [
  { label: 'Todas' },
  { value: 'DRAFT', label: 'Borradores' },
  { value: 'PUBLISHED', label: 'Publicadas' },
];

export function ReleaseNotesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const status = (searchParams.get('status') || undefined) as ReleaseNoteStatus | undefined;
  const { data, isLoading, isError, refetch } = useReleaseNotes({ page, limit: 10, status });
  const notes = data?.data ?? [];

  const go = (next: { page?: number; status?: ReleaseNoteStatus }) => {
    const params = new URLSearchParams();
    if (next.status) params.set('status', next.status);
    if (next.page && next.page > 1) params.set('page', String(next.page));
    setSearchParams(params);
  };

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text">Novedades</h1>
          <p className="mt-1 text-sm text-text-secondary">Lo nuevo que ven los clubes en la app y en la web.</p>
        </div>
        <Link
          to="/release-notes/new"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-hover sm:w-auto"
        >
          <Plus size={18} /> Nueva novedad
        </Link>
      </div>

      <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
        {FILTERS.map((filter) => (
          <button
            key={filter.label}
            onClick={() => go({ status: filter.value })}
            aria-pressed={status === filter.value}
            className={cn(
              'h-11 shrink-0 rounded-full px-4 text-sm font-medium transition',
              status === filter.value ? 'bg-sidebar text-white' : 'bg-surface text-text-secondary ring-1 ring-inset ring-border hover:text-text',
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-border/50" />)}
        </div>
      ) : isError ? (
        <div className="space-y-3">
          <EmptyState icon={<Sparkles size={22} />} title="No se pudieron cargar" description="Revisa la conexión e intenta de nuevo." />
          <Button variant="outline" onClick={() => refetch()} className="h-11 w-full rounded-xl">Reintentar</Button>
        </div>
      ) : notes.length === 0 ? (
        <EmptyState
          icon={<Sparkles size={22} />}
          title={status ? 'No hay ninguna aquí' : 'Aún no hay novedades'}
          description={status ? undefined : 'Escribe la primera: queda como borrador hasta que la publiques.'}
        />
      ) : (
        <div className="space-y-3">
          {notes.map((note) => <ReleaseNoteCard key={note.id} note={note} />)}
        </div>
      )}

      <Pagination
        page={data?.page ?? page}
        lastPage={data?.lastPage ?? 1}
        total={data?.total}
        itemLabel="novedades"
        onChange={(next) => go({ status, page: next })}
      />
    </div>
  );
}

import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ChevronRight, Search, User, Users, X } from 'lucide-react';
import { useAthletes } from './hooks/useAthletes';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ageFrom } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { AthleteFilter, AthleteListItem } from '@/services/athletes/athletes.types';
import { TONE_CLASSES, type Tone } from '@/lib/status';

const FILTERS: { value: AthleteFilter; label: string; tone: Tone }[] = [
  { value: 'WITH_CLUB', label: 'Con club', tone: 'success' },
  { value: 'NO_CLUB', label: 'Sin club', tone: 'neutral' },
  { value: 'NEEDS_REVIEW', label: 'Documento por revisar', tone: 'warning' },
];

function AthleteRow({ athlete }: { athlete: AthleteListItem }) {
  const age = ageFrom(athlete.birthDate);
  return (
    <Link
      to={`/athletes/${athlete.id}`}
      className="flex min-h-[72px] items-center gap-3 rounded-2xl border border-border/70 bg-surface p-3 transition hover:border-primary/40 hover:shadow-md sm:p-4"
    >
      {athlete.photoUrl ? (
        <img src={athlete.photoUrl} alt="" className="h-12 w-12 shrink-0 rounded-xl border border-border object-cover" />
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary-hover">
          <User size={22} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="truncate font-semibold text-text">{athlete.fullName}</p>
          {athlete.needsReview && (
            <Badge tone="warning" title="Documento de relleno o repetido con otra persona">
              <AlertTriangle size={11} /> Revisar documento
            </Badge>
          )}
        </div>
        <p className="text-sm text-text-secondary">
          {athlete.documentType} {athlete.documentNumber}
          {age !== null && ` · ${age} años`}
        </p>
        <div className="mt-1 flex flex-wrap gap-1">
          {athlete.currentClubs.length > 0 ? (
            athlete.currentClubs.map((c) => (
              <Badge key={c.id} tone="success">
                {c.name}
              </Badge>
            ))
          ) : (
            <Badge tone="neutral">Sin club actualmente</Badge>
          )}
          {athlete.fichas > 1 && <Badge tone="info">{athlete.fichas} fichas</Badge>}
        </div>
      </div>
      <ChevronRight size={18} className="shrink-0 text-text-secondary" />
    </Link>
  );
}

/**
 * Deportistas en todo ClubSport (la persona, no la ficha de un club): buscar
 * por nombre o documento y entrar a todo lo suyo.
 */
export function AthletesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10);
  const search = searchParams.get('search') || '';
  const filter = (searchParams.get('filter') || '') as AthleteFilter | '';
  const [searchInput, setSearchInput] = useState(search);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setSearchParams(next);
  };

  const { data, isLoading, isError, isFetching } = useAthletes({
    page,
    limit: 20,
    search: search || undefined,
    filter: filter || undefined,
  });
  const counts = data?.counts;
  const athletes = data?.data ?? [];
  const total = data?.total ?? 0;
  const applySearch = () => updateParams({ search: searchInput.trim() || undefined, page: '1' });

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text">Deportistas</h1>
          <p className="mt-0.5 text-sm text-text-secondary">
            {total > 0
              ? `${total} deportistas${search || filter ? ' con estos filtros' : ' en ClubSport'}`
              : 'Cada deportista es una persona con sus fichas en uno o varios clubes.'}
          </p>
        </div>
        {isFetching && !isLoading && <span className="h-2 w-2 animate-ping rounded-full bg-primary" aria-label="Actualizando" />}
      </div>

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
        <input
          type="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && applySearch()}
          onBlur={() => searchInput.trim() !== search && applySearch()}
          placeholder="Buscar por nombre o número de documento…"
          className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-10 text-base text-text placeholder:text-text-secondary/70 transition focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/15 sm:text-sm"
        />
        {searchInput && (
          <button
            onClick={() => {
              setSearchInput('');
              updateParams({ search: undefined, page: '1' });
            }}
            aria-label="Limpiar búsqueda"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-secondary hover:bg-bg hover:text-text"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          onClick={() => updateParams({ filter: undefined, page: '1' })}
          className={cn(
            'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition',
            !filter ? 'bg-sidebar text-white shadow-md' : 'bg-surface text-text-secondary ring-1 ring-border hover:text-text',
          )}
        >
          Todos{counts && <span className="opacity-70">{counts.all}</span>}
        </button>
        {FILTERS.map((f) => {
          const active = filter === f.value;
          const t = TONE_CLASSES[f.tone];
          return (
            <button
              key={f.value}
              onClick={() => updateParams({ filter: active ? undefined : f.value, page: '1' })}
              className={cn(
                'inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition',
                active ? cn(t.badge, 'shadow-sm ring-2 ring-inset') : 'bg-surface text-text-secondary ring-1 ring-border hover:text-text',
              )}
            >
              <span className={cn('h-2 w-2 rounded-full', t.dot)} />
              {f.label}
              {counts && <span className="opacity-70">{counts[f.value]}</span>}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-border/50" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl bg-rose-50 py-12 text-center text-rose-700">Error al cargar los deportistas.</div>
      ) : athletes.length === 0 ? (
        <EmptyState
          icon={<Users size={22} />}
          title={search || filter ? 'No hay deportistas con estos filtros' : 'Aún no hay deportistas'}
          description={search || filter ? 'Prueba con otra parte del nombre, el documento sin puntos u otro filtro.' : undefined}
        />
      ) : (
        <div className={cn('grid gap-3 transition-opacity lg:grid-cols-2', isFetching && 'opacity-70')}>
          {athletes.map((a) => (
            <AthleteRow key={a.id} athlete={a} />
          ))}
        </div>
      )}

      <Pagination
        page={data?.page ?? page}
        lastPage={data?.lastPage ?? 1}
        total={total}
        itemLabel="deportistas"
        onChange={(p) => {
          updateParams({ page: String(p) });
          document.getElementById('app-main')?.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="border-t border-border/70 pt-4"
      />
    </div>
  );
}

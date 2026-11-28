import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, PencilLine, User } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ageFrom, formatBirthDate, formatRelative } from '@/lib/format';
import { useAthleteDetail } from './hooks/useAthletes';
import { IdentityCorrectionModal } from './components/IdentityCorrectionModal';
import {
  AthleteChanges,
  AthleteDocsAndConsents,
  AthleteFichas,
  AthletePersonData,
  AthleteStats,
} from './components/AthleteSections';

/** Todo sobre un deportista en ClubSport: datos, clubes, estadísticas y cambios. */
export function AthleteDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data: athlete, isLoading, isError } = useAthleteDetail(id);
  const [correcting, setCorrecting] = useState(false);

  const goBack = () => (window.history.length > 2 ? navigate(-1) : navigate('/athletes'));

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-40 animate-pulse rounded-2xl bg-border/50" />
        <div className="h-28 animate-pulse rounded-2xl bg-border/50" />
        <div className="h-64 animate-pulse rounded-2xl bg-border/50" />
      </div>
    );
  }
  if (isError || !athlete) {
    return <div className="rounded-2xl bg-rose-50 py-12 text-center text-rose-700">No se encontró el deportista.</div>;
  }

  const { person } = athlete;
  const age = ageFrom(person.birthDate);
  const current = athlete.fichas.filter((f) => !f.deletedAt && ['ACTIVE', 'PENDING', 'SUSPENDED', 'INACTIVE'].includes(f.status));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <button
          onClick={goBack}
          aria-label="Volver"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-text-secondary transition hover:text-text"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-text-secondary">Deportista</p>
          <p className="truncate font-semibold text-text">{person.fullName}</p>
        </div>
      </div>

      <Card className="p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {person.photoUrl ? (
            <img src={person.photoUrl} alt="" className="h-20 w-20 shrink-0 rounded-2xl border border-border object-cover" />
          ) : (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary-hover">
              <User size={32} />
            </div>
          )}
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-text">{person.fullName}</h1>
              {athlete.needsReview && (
                <Badge tone="warning" size="md">
                  <AlertTriangle size={12} /> Documento por revisar
                </Badge>
              )}
            </div>
            <p className="text-sm text-text-secondary">
              {person.documentType} {person.documentNumber} · Nació el {formatBirthDate(person.birthDate)}
              {age !== null && ` (${age} años)`}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {current.length > 0 ? (
                current.map((f) => (
                  <Badge key={f.id} tone="success">
                    {f.club.name}
                  </Badge>
                ))
              ) : (
                <Badge tone="neutral">Sin club actualmente</Badge>
              )}
            </div>
            <p className="text-xs text-text-secondary">En ClubSport desde {formatRelative(athlete.createdAt)}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-2 border-t border-border/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-secondary">
            Correcciones que le quedan: nombre {athlete.correctionsLeft.fullName}, documento {athlete.correctionsLeft.documentNumber},
            fecha {athlete.correctionsLeft.birthDate}. ClubSport puede corregir siempre, con motivo.
          </p>
          <button
            onClick={() => setCorrecting(true)}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-text transition hover:bg-bg"
          >
            <PencilLine size={16} /> Corregir identidad
          </button>
        </div>
      </Card>

      <AthleteStats totals={athlete.history.totals} />
      <AthleteFichas fichas={athlete.fichas} stints={athlete.history.stints} />
      <AthletePersonData person={person} />
      <AthleteDocsAndConsents documents={athlete.documents} consents={athlete.consents} />
      <AthleteChanges changes={athlete.changes} />

      {correcting && <IdentityCorrectionModal athlete={athlete} onClose={() => setCorrecting(false)} />}
    </div>
  );
}

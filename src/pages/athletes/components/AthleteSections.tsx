import { ArrowRight, CalendarCheck, FileText, Goal, Shirt, Square, Timer, Trophy, Building2, Wallet } from 'lucide-react';
import { Card, EmptyState, SectionTitle, StatCard } from '@/components/ui/Card';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { InfoList, InfoRow } from '@/components/ui/InfoRow';
import { CLUB_STATUS, PLAYER_STATUS } from '@/lib/status';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/format';
import type {
  AthleteChange,
  AthleteConsent,
  AthleteDetail,
  AthleteDocument,
  AthleteFicha,
  AthletePerson,
  AthleteStint,
} from '@/services/athletes/athletes.types';
import { CONSENT_LABELS, DOCUMENT_LABELS, SOURCE_LABELS, changeValue, fieldLabel, formatMinutes } from '../athlete-labels';

/** Números de la carrera completa (todos sus clubes). */
export function AthleteStats({ totals }: { totals: AthleteDetail['history']['totals'] }) {
  const cards = [
    { label: 'Partidos jugados', value: totals.matchesPlayed, hint: `${totals.starts} como titular`, icon: <Shirt size={18} />, accent: 'primary' as const },
    { label: 'Minutos', value: formatMinutes(totals.minutes), icon: <Timer size={18} />, accent: 'sky' as const },
    { label: 'Goles', value: totals.goals, icon: <Goal size={18} />, accent: 'emerald' as const },
    {
      label: 'Tarjetas',
      value: `${totals.yellowCards} / ${totals.redCards}`,
      hint: 'amarillas / rojas',
      icon: <Square size={18} />,
      accent: 'amber' as const,
    },
    { label: 'Torneos', value: totals.tournaments, icon: <Trophy size={18} />, accent: 'violet' as const },
    { label: 'Clubes', value: totals.clubs, icon: <Building2 size={18} />, accent: 'rose' as const },
  ];
  return (
    <section>
      <SectionTitle>Estadísticas de su carrera</SectionTitle>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((c, i) => (
          <StatCard key={c.label} index={i} {...c} />
        ))}
      </div>
      <p className="mt-2 text-xs text-text-secondary">Partidos de torneos en ClubSport (los amistosos y entrenamientos no cuentan).</p>
    </section>
  );
}

function FichaCard({ ficha, stint }: { ficha: AthleteFicha; stint?: AthleteStint }) {
  const { attendance: att, payments: pay } = ficha;
  return (
    <Card className="space-y-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-text">{ficha.club.name}</p>
          <p className="text-sm text-text-secondary">
            {[ficha.club.sport?.name, ficha.category?.name, ficha.jerseyNumber != null ? `#${ficha.jerseyNumber}` : null]
              .filter(Boolean)
              .join(' · ')}
          </p>
          <p className="text-xs text-text-secondary">
            {formatDate(ficha.createdAt)} – {ficha.deletedAt ? formatDate(ficha.deletedAt) : 'hoy'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge map={PLAYER_STATUS} value={ficha.status} />
          {ficha.club.status !== 'ACTIVE' && <StatusBadge map={CLUB_STATUS} value={ficha.club.status} />}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-bg p-3">
          <p className="flex items-center gap-1.5 text-xs text-text-secondary"><CalendarCheck size={13} /> Asistencia</p>
          <p className="text-lg font-bold text-text">{att.rate !== null ? `${att.rate}%` : '—'}</p>
          <p className="text-xs text-text-secondary">
            {att.total > 0 ? `${att.present} presente · ${att.late} tarde · ${att.absent} ausente · ${att.excused} excusa` : 'Sin registros'}
          </p>
        </div>
        <div className="rounded-xl bg-bg p-3">
          <p className="flex items-center gap-1.5 text-xs text-text-secondary"><Wallet size={13} /> Cobros</p>
          <p className="text-lg font-bold text-text">{formatCurrency(pay.paid)}</p>
          <p className="text-xs text-text-secondary">
            {pay.count > 0
              ? `pagado de ${formatCurrency(pay.total)} · debe ${formatCurrency(pay.pending)}${pay.overdue ? ` · ${pay.overdue} vencidos` : ''}`
              : 'Sin cobros'}
          </p>
        </div>
        <div className="rounded-xl bg-bg p-3">
          <p className="flex items-center gap-1.5 text-xs text-text-secondary"><Shirt size={13} /> En este club</p>
          <p className="text-lg font-bold text-text">{stint?.matchesPlayed ?? 0} partidos</p>
          <p className="text-xs text-text-secondary">
            {stint ? `${stint.goals} goles · ${stint.yellowCards} amarillas · ${stint.redCards} rojas · ${formatMinutes(stint.minutes)}` : '—'}
          </p>
        </div>
      </div>

      {stint && stint.tournaments.length > 0 && (
        <ul className="space-y-1 border-t border-border/60 pt-3">
          {stint.tournaments.map((t) => (
            <li key={`${t.id}-${t.team}`} className="flex items-center gap-2 text-sm text-text-secondary">
              <Trophy size={13} className="shrink-0 text-amber-500" />
              <span className="truncate">{t.name} · {t.category} · {t.team}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

/** Cada club por el que pasó, con su asistencia, cobros y números. */
export function AthleteFichas({ fichas, stints }: { fichas: AthleteFicha[]; stints: AthleteStint[] }) {
  return (
    <section>
      <SectionTitle>Clubes y fichas ({fichas.length})</SectionTitle>
      <div className="space-y-3">
        {[...fichas].reverse().map((f) => (
          <FichaCard key={f.id} ficha={f} stint={stints.find((s) => s.playerId === f.id)} />
        ))}
      </div>
    </section>
  );
}

const phone = (prefix: string | null, number: string | null) => (number ? `${prefix ?? ''} ${number}`.trim() : '—');

/** Datos personales: son de la persona y se comparten entre sus clubes. */
export function AthletePersonData({ person }: { person: AthletePerson }) {
  const rows: [string, string][] = [
    ['Acudiente principal', [person.guardian1Name, person.guardian1Relation].filter(Boolean).join(' · ') || '—'],
    ['Ocupación', person.guardian1Occupation || '—'],
    ['Teléfono principal', phone(person.phone1Prefix, person.phone1)],
    ['Segundo acudiente', [person.guardian2Name, person.guardian2Relation].filter(Boolean).join(' · ') || '—'],
    ['Teléfono alterno', phone(person.phone2Prefix, person.phone2)],
    ['Correo', person.email || '—'],
    ['Tipo de sangre', person.bloodType || '—'],
    ['EPS', person.eps || '—'],
    ['Peso / estatura', [person.weight ? `${person.weight} kg` : null, person.height ? `${person.height} cm` : null].filter(Boolean).join(' · ') || '—'],
    ['Colegio', [person.school, person.grade ? `${person.grade}°` : null].filter(Boolean).join(' · ') || '—'],
    ['Dirección', [person.address, person.neighborhood].filter(Boolean).join(' · ') || '—'],
  ];
  return (
    <section>
      <SectionTitle>Datos personales</SectionTitle>
      <InfoList>
        {rows.map(([label, value]) => (
          <InfoRow key={label} label={label} value={value} />
        ))}
      </InfoList>
    </section>
  );
}

/** Documentos de la persona y autorizaciones del acudiente. */
export function AthleteDocsAndConsents({ documents, consents }: { documents: AthleteDocument[]; consents: AthleteConsent[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section>
        <SectionTitle>Documentos</SectionTitle>
        {documents.length === 0 ? (
          <EmptyState icon={<FileText size={22} />} title="Sin documentos" />
        ) : (
          <InfoList>
            {documents.map((d) => (
              <InfoRow
                key={d.id}
                label={d.name || DOCUMENT_LABELS[d.type] || d.type}
                value={
                  <a href={d.fileUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary-hover hover:underline">
                    Ver
                  </a>
                }
                sub={d.expiresAt ? `Vence ${formatDate(d.expiresAt)}` : `Actualizado ${formatDate(d.updatedAt)}`}
              />
            ))}
          </InfoList>
        )}
      </section>
      <section>
        <SectionTitle>Autorizaciones para traer su información</SectionTitle>
        {consents.length === 0 ? (
          <EmptyState icon={<FileText size={22} />} title="Ningún club la ha pedido" />
        ) : (
          <InfoList>
            {consents.map((c) => (
              <InfoRow
                key={c.id}
                label={c.club?.name ?? 'Club'}
                value={formatDate(c.createdAt)}
                sub={[CONSENT_LABELS[c.method] ?? c.method, c.declaredBy].filter(Boolean).join(' · ')}
              />
            ))}
          </InfoList>
        )}
      </section>
    </div>
  );
}

/** Historial de cambios de los datos personales, con club, usuario y motivo. */
export function AthleteChanges({ changes }: { changes: AthleteChange[] }) {
  return (
    <section>
      <SectionTitle>Historial de cambios ({changes.length})</SectionTitle>
      {changes.length === 0 ? (
        <EmptyState icon={<FileText size={22} />} title="Todavía no hay cambios en sus datos" />
      ) : (
        <div className="space-y-2">
          {changes.map((c) => {
            const isDocument = c.field.startsWith('document:');
            return (
              <Card key={c.id} className="space-y-1 p-3 sm:p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-text">{fieldLabel(c.field)}</p>
                  <p className="text-xs text-text-secondary">{formatDateTime(c.createdAt)}</p>
                </div>
                {isDocument ? (
                  <p className="text-sm text-text-secondary">
                    {c.oldValue ? 'Se reemplazó el archivo' : 'Se subió el archivo'}
                    {c.newValue && (
                      <>
                        {' · '}
                        <a href={c.newValue} target="_blank" rel="noreferrer" className="font-semibold text-primary-hover hover:underline">
                          Ver
                        </a>
                      </>
                    )}
                  </p>
                ) : (
                  <p className="flex flex-wrap items-center gap-1.5 text-sm">
                    <span className="text-text-secondary line-through">{changeValue(c.field, c.oldValue)}</span>
                    <ArrowRight size={13} className="text-text-secondary" />
                    <span className="font-medium text-text">{changeValue(c.field, c.newValue)}</span>
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-text-secondary">
                  <Badge tone={c.source === 'SUPERADMIN' || c.source === 'SCRIPT' ? 'info' : 'neutral'}>
                    {SOURCE_LABELS[c.source] ?? c.source}
                  </Badge>
                  {c.club && <span>{c.club.name}</span>}
                  {c.byUser && <span>· {c.byUser}</span>}
                  {c.reason && <span>· Motivo: {c.reason}</span>}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}

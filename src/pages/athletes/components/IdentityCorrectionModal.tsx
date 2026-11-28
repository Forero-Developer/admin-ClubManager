import { useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '@/components/ui/Modal';
import { getErrorMessage } from '@/lib/errors';
import { cn } from '@/lib/utils';
import type { AthleteDetail } from '@/services/athletes/athletes.types';
import { useUpdateAthleteIdentity } from '../hooks/useAthletes';
import { DOCUMENT_TYPES } from '../athlete-labels';

const inputClass =
  'h-11 w-full rounded-xl border border-border bg-surface px-3 text-base text-text transition focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/15 sm:text-sm';

/**
 * ClubSport corrige nombre, tipo, número de documento o fecha de nacimiento
 * aunque ya se haya usado la corrección única. El motivo es obligatorio:
 * queda en el historial y el club lo ve.
 */
export function IdentityCorrectionModal({ athlete, onClose }: { athlete: AthleteDetail; onClose: () => void }) {
  const { person, correctionsLeft } = athlete;
  const [fullName, setFullName] = useState(person.fullName);
  const [documentType, setDocumentType] = useState(person.documentType);
  const [documentNumber, setDocumentNumber] = useState(person.documentNumber);
  const [birthDate, setBirthDate] = useState(person.birthDate.slice(0, 10));
  const [reason, setReason] = useState('');
  const { mutateAsync, isPending } = useUpdateAthleteIdentity(athlete.id);

  const changed =
    fullName.trim() !== person.fullName ||
    documentType !== person.documentType ||
    documentNumber.trim() !== person.documentNumber ||
    birthDate !== person.birthDate.slice(0, 10);

  const save = async () => {
    try {
      await mutateAsync({
        fullName: fullName.trim(),
        documentType,
        documentNumber: documentNumber.trim(),
        birthDate,
        reason: reason.trim(),
      });
      toast.success('Identidad corregida', { description: 'Se actualizó en todos sus clubes.' });
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'No se pudo corregir'));
    }
  };

  const used = (left: number) =>
    left > 0 ? null : <span className="text-xs font-normal text-amber-700">(ya usó su corrección)</span>;

  return (
    <Modal
      open
      onClose={onClose}
      size="md"
      title="Corregir identidad"
      description="Se actualiza en la persona y en todas sus fichas, y avisa a los torneos donde esté inscrito."
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            disabled={isPending}
            className="h-11 rounded-xl border border-border px-4 text-sm font-semibold text-text transition hover:bg-bg disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={save}
            disabled={isPending || !changed || !reason.trim()}
            className="h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
          >
            {isPending ? 'Guardando…' : 'Guardar corrección'}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-text">Nombre completo {used(correctionsLeft.fullName)}</span>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} />
        </label>

        <div className="space-y-1.5">
          <span className="text-sm font-semibold text-text">Tipo de documento</span>
          <div className="flex flex-wrap gap-2">
            {[...new Set([...DOCUMENT_TYPES, person.documentType])].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setDocumentType(t)}
                aria-pressed={documentType === t}
                className={cn(
                  'h-11 min-w-14 rounded-xl border px-3 text-sm font-semibold transition',
                  documentType === t ? 'border-primary bg-primary-light text-primary-hover' : 'border-border text-text-secondary hover:bg-bg',
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-text">Número de documento {used(correctionsLeft.documentNumber)}</span>
          <input value={documentNumber} onChange={(e) => setDocumentNumber(e.target.value)} className={inputClass} inputMode="numeric" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-text">Fecha de nacimiento {used(correctionsLeft.birthDate)}</span>
          <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className={inputClass} />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-text">Motivo del cambio *</span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            maxLength={300}
            rows={3}
            placeholder="Ej. El acudiente envió el registro civil con el nombre correcto."
            className="w-full rounded-xl border border-border bg-surface p-3 text-base text-text transition focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/15 sm:text-sm"
          />
          <span className="text-xs text-text-secondary">Queda en el historial y lo ve el club.</span>
        </label>
      </div>
    </Modal>
  );
}

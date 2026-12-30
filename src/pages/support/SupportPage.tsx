import { useState, type FormEvent } from 'react';
import { ExternalLink, LifeBuoy, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, EmptyState } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { formatDateTime } from '@/lib/format';
import type { SupportSettings } from '@/services/platform-settings/platform-settings.types';
import { usePlatformSettings, useUpdateSupport } from './hooks/usePlatformSettings';

const TEST_MESSAGE = 'Prueba del número de soporte de ClubSport Manager.';

const WHERE_IT_SHOWS = [
  '"¿No puedes entrar?" en el ingreso de deportistas',
  '"¿Necesitas ayuda?" en el inicio de la app',
  'Ayuda de suscripciones, planes y recargas',
  'Portal de organizadores',
];

const digitsOf = (phone: string) => phone.replace(/\D/g, '');

/** El servidor agrega +57 a un celular colombiano sin indicativo: se prueba el mismo número. */
const testUrl = (phone: string) => {
  const digits = digitsOf(phone);
  const full = !phone.trim().startsWith('+') && digits.length === 10 ? `57${digits}` : digits;
  return `https://api.whatsapp.com/send?phone=${full}&text=${encodeURIComponent(TEST_MESSAGE)}`;
};

function SupportForm({ support }: { support: SupportSettings }) {
  const [phone, setPhone] = useState(support.whatsapp);
  const update = useUpdateSupport();
  const valid = digitsOf(phone).length >= 10;
  const changed = digitsOf(phone) !== digitsOf(support.whatsapp);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (valid && changed) update.mutate(phone.trim(), { onSuccess: (saved) => setPhone(saved.whatsapp) });
  };

  return (
    <Card className="p-5 sm:p-6">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="support-whatsapp" className="mb-1.5 block text-sm font-semibold text-text">
            WhatsApp de soporte
          </label>
          <Input
            id="support-whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            maxLength={30}
            placeholder="+57 300 123 4567"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="h-12 rounded-xl bg-surface text-base"
          />
          <p className="mt-1.5 text-xs text-text-secondary">
            Con el indicativo del país. Sin él se guarda como número de Colombia (+57).
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            type="submit"
            disabled={!valid || !changed}
            isLoading={update.isPending}
            className="h-11 rounded-xl px-6"
          >
            Guardar número
          </Button>
          <a
            href={valid ? testUrl(phone) : undefined}
            aria-disabled={!valid}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-medium text-text transition-colors hover:bg-bg aria-disabled:pointer-events-none aria-disabled:opacity-50"
          >
            <ExternalLink size={16} /> Probar en WhatsApp
          </a>
        </div>

        <p className="text-xs text-text-secondary">
          {support.updatedAt ? `Último cambio: ${formatDateTime(support.updatedAt)}` : 'Es el número por defecto.'}
        </p>
      </form>
    </Card>
  );
}

export function SupportPage() {
  const { data, isLoading, isError, refetch } = usePlatformSettings();

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text">Soporte</h1>
        <p className="mt-1 text-sm text-text-secondary">El número al que escriben los clubes, deportistas y organizadores.</p>
      </div>

      {isLoading && <div className="h-56 animate-pulse rounded-2xl bg-border/40" />}

      {isError && (
        <div className="space-y-3">
          <EmptyState icon={<LifeBuoy size={22} />} title="No se pudo cargar" description="Revisa la conexión e intenta de nuevo." />
          <Button variant="outline" onClick={() => refetch()} className="h-11 w-full rounded-xl">
            Reintentar
          </Button>
        </div>
      )}

      {data && <SupportForm support={data.support} />}

      <Card className="p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <Smartphone size={18} className="text-primary-hover" />
          <h2 className="text-sm font-semibold text-text">Dónde aparece</h2>
        </div>
        <ul className="space-y-2 text-sm text-text-secondary">
          {WHERE_IT_SHOWS.map((place) => (
            <li key={place} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {place}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-text-secondary">
          El cambio se ve al volver a abrir la app o la web. Las versiones de la app anteriores a la 1.2.8 siguen con el número viejo.
        </p>
      </Card>
    </div>
  );
}

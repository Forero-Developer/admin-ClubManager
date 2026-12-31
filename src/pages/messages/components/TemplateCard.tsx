import { useState } from 'react';
import { ChevronDown, ChevronUp, Pencil } from 'lucide-react';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import type { MessageTemplate } from '@/services/message-templates/message-templates.types';
import { TEMPLATE_STATUS } from '../messages.constants';
import { TemplateSwitch } from './TemplateSwitch';
import { WhatsappPreview } from './WhatsappPreview';

interface TemplateCardProps {
  template: MessageTemplate;
  busy: boolean;
  onToggle: (enabled: boolean) => void;
  onEdit: () => void;
  /** Sin ellas ya está en la punta */
  onUp?: () => void;
  onDown?: () => void;
}

export function TemplateCard({ template, busy, onToggle, onEdit, onUp, onDown }: TemplateCardProps) {
  const { name, description, enabled, blocker, status } = template;
  const [open, setOpen] = useState(false);
  return (
    <Card className="flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-text">{name}</h2>
            <StatusBadge map={TEMPLATE_STATUS} value={status} />
          </div>
          <p className="mt-1 text-sm text-text-secondary">{description || 'Sin descripción'}</p>
          <p className={cn('mt-1 text-sm font-semibold', enabled ? 'text-primary-hover' : 'text-text-secondary')}>
            {enabled ? 'Los clubes lo pueden enviar' : 'Apagado: los clubes no lo ven'}
          </p>
        </div>
        <TemplateSwitch
          on={enabled}
          disabled={busy || (!enabled && !!blocker)}
          label={`${enabled ? 'Apagar' : 'Encender'} ${name}`}
          onChange={onToggle}
        />
      </div>

      {blocker && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">{blocker}</p>}

      <div>
        <div className={cn('relative', !open && 'max-h-40 overflow-hidden rounded-2xl')}>
          <WhatsappPreview {...template} />
          {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-primary-light to-transparent" />}
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="h-11 text-sm font-semibold text-primary-hover hover:underline"
        >
          {open ? 'Ver menos' : 'Ver completo'}
        </button>
      </div>

      <div className="mt-auto flex items-center gap-2">
        <Button variant="outline" onClick={onEdit} className="h-11 flex-1 rounded-xl">
          <Pencil size={16} className="mr-2" /> Editar
        </Button>
        <Button variant="outline" size="icon" disabled={busy || !onUp} onClick={onUp} aria-label={`Subir ${name}`} className="h-11 w-11 rounded-xl">
          <ChevronUp size={18} />
        </Button>
        <Button variant="outline" size="icon" disabled={busy || !onDown} onClick={onDown} aria-label={`Bajar ${name}`} className="h-11 w-11 rounded-xl">
          <ChevronDown size={18} />
        </Button>
      </div>
    </Card>
  );
}

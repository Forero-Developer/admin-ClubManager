import { useState } from 'react';
import { ChevronDown, MessageSquareLock } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MessageTemplate } from '@/services/message-templates/message-templates.types';
import { WhatsappPreview } from './WhatsappPreview';

/** Lo que hay en WhatsApp y no es para recordar pagos: solo se mira, no se enciende ni se edita. */
export function OtherTemplates({ templates }: { templates: MessageTemplate[] }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="rounded-2xl border border-border bg-surface">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center gap-3 p-4 text-left sm:p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bg text-text-secondary">
          <MessageSquareLock size={20} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-bold text-text">Otras plantillas de WhatsApp ({templates.length})</span>
          <span className="block text-sm text-text-secondary">No tienes que hacer nada con ellas.</span>
        </span>
        <ChevronDown size={20} className={cn('shrink-0 text-text-secondary transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ul className="divide-y divide-border border-t border-border px-4 sm:px-5">
          {templates.map((template) => (
            <OtherTemplate key={template.id} template={template} />
          ))}
        </ul>
      )}
    </section>
  );
}

function OtherTemplate({ template }: { template: MessageTemplate }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="py-3">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-text">{template.name}</p>
          <p className="text-sm text-text-secondary">{template.reserved}</p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="h-11 shrink-0 px-2 text-sm font-semibold text-primary-hover hover:underline"
        >
          {open ? 'Ocultar' : 'Ver mensaje'}
        </button>
      </div>
      {open && (
        <div className="mt-2 max-w-md">
          <WhatsappPreview {...template} />
        </div>
      )}
    </li>
  );
}

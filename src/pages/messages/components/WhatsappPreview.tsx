import type { ReactNode } from 'react';
import type { MessageTemplate } from '@/services/message-templates/message-templates.types';
import { FIELD_EXAMPLES } from '../messages.constants';

type PreviewProps = Pick<MessageTemplate, 'header' | 'text' | 'footer' | 'fields'>;

/** *negrita* de WhatsApp */
const withBold = (text: string): ReactNode[] =>
  text.split(/(\*[^*\n]+\*)/).map((part, i) => (/^\*[^*\n]+\*$/.test(part) ? <strong key={i}>{part.slice(1, -1)}</strong> : part));

/** El mensaje como le llega a una familia. Un espacio sin dato se ve marcado. */
export function WhatsappPreview({ header, text, footer, fields }: PreviewProps) {
  const filled = text.replace(/\{\{\s*(\w+)\s*\}\}/g, (hole, name: string) => (fields[name] ? FIELD_EXAMPLES[fields[name]] : hole));
  return (
    <div className="rounded-2xl bg-primary-light p-3">
      <div className="space-y-2 whitespace-pre-wrap break-words rounded-2xl rounded-tl-md bg-surface p-3 text-sm text-text shadow-sm">
        {header && <p className="font-bold">{header}</p>}
        <p>{withBold(filled)}</p>
        {footer && <p className="text-xs text-text-secondary">{footer}</p>}
      </div>
    </div>
  );
}

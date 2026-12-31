import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/lib/utils';
import type { MessageTemplate } from '@/services/message-templates/message-templates.types';
import { useUpdateTemplate } from '../hooks/useMessageTemplates';
import { FIELDS } from '../messages.constants';
import { WhatsappPreview } from './WhatsappPreview';

const FORM_ID = 'template-form';
const INPUT = 'h-12 rounded-xl bg-surface text-base';

/** Cómo ven el mensaje los clubes y qué dato va en cada espacio. El texto es el que aprobó WhatsApp. */
export function TemplateEditor({ template, onClose }: { template: MessageTemplate; onClose: () => void }) {
  const [name, setName] = useState(template.name);
  const [description, setDescription] = useState(template.description);
  const [fields, setFields] = useState(template.fields);
  const update = useUpdateTemplate();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    update.mutate({ id: template.id, name: name.trim(), description: description.trim(), fields }, { onSuccess: onClose });
  };

  return (
    <Modal
      open
      onClose={onClose}
      title="Editar mensaje"
      description={`En WhatsApp se llama ${template.id}`}
      footer={
        <Button type="submit" form={FORM_ID} disabled={!name.trim()} isLoading={update.isPending} className="h-12 w-full rounded-xl text-base">
          Guardar
        </Button>
      }
    >
      <form id={FORM_ID} onSubmit={submit} className="space-y-5">
        <div>
          <label htmlFor="template-name" className="mb-1.5 block text-sm font-semibold text-text">
            Nombre
          </label>
          <Input id="template-name" maxLength={30} value={name} onChange={(e) => setName(e.target.value)} className={INPUT} />
        </div>
        <div>
          <label htmlFor="template-description" className="mb-1.5 block text-sm font-semibold text-text">
            Cuándo usarlo
          </label>
          <Input
            id="template-description"
            maxLength={80}
            placeholder="Para un primer recordatorio"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={INPUT}
          />
        </div>

        {template.holes.length > 0 && (
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-text">Qué dato va en cada espacio</p>
              <p className="text-sm text-text-secondary">Se llenan solos con los datos de cada familia.</p>
            </div>
            {template.holes.map((hole) => (
              <div key={hole} role="radiogroup" aria-label={`Espacio ${hole}`}>
                <p className="mb-1.5 text-sm text-text-secondary">
                  Espacio <span className="font-mono font-bold text-text">{`{{${hole}}}`}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {FIELDS.map((field) => {
                    const on = fields[hole] === field;
                    return (
                      <button
                        key={field}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setFields((prev) => ({ ...prev, [hole]: field }))}
                        className={cn(
                          'h-11 rounded-full border px-4 text-sm font-semibold transition-colors',
                          on ? 'border-primary-hover bg-primary-light text-primary-hover' : 'border-border text-text-secondary hover:bg-bg',
                        )}
                      >
                        {field}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <p className="mb-1.5 text-sm font-semibold text-text">Así le llega a la familia</p>
          <WhatsappPreview {...template} fields={fields} />
          <p className="mt-1.5 text-sm text-text-secondary">El texto solo se cambia en WhatsApp, porque ellos lo aprueban.</p>
        </div>
      </form>
    </Modal>
  );
}

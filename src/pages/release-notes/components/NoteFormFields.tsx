import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import type { ReleaseNoteInput, ReleaseNoteTarget } from '@/services/release-notes/release-notes.types';
import type { NoteErrors } from '../release-note-form';
import {
  ACTION_LABEL_LIMIT,
  AUDIENCES,
  BODY_LIMIT,
  DEFAULT_ACTION_LABEL,
  KINDS,
  PLATFORMS,
  TARGETS,
  TITLE_LIMIT,
} from '../release-notes.constants';
import { ChipGroup } from './ChipGroup';
import { Field } from './Field';
import { ImageField } from './ImageField';

const INPUT =
  'w-full rounded-xl border border-border bg-surface px-3.5 text-base text-text placeholder:text-text-secondary/60 transition focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/15';

/** Marca o desmarca, sin cambiar el orden de las opciones. */
const toggled = <T extends string>(values: T[], value: T) =>
  values.includes(value) ? values.filter((v) => v !== value) : [...values, value];

interface NoteFormFieldsProps {
  note: ReleaseNoteInput;
  errors: NoteErrors;
  onChange: (changes: Partial<ReleaseNoteInput>) => void;
}

export function NoteFormFields({ note, errors, onChange }: NoteFormFieldsProps) {
  const pickTarget = (target: ReleaseNoteTarget) =>
    onChange({ actionTarget: note.actionTarget === target ? null : target });

  return (
    <div className="space-y-4">
      <Card className="space-y-5 p-5 sm:p-6">
        <Field label="Qué es">
          <ChipGroup label="Qué es" options={KINDS} selected={[note.kind]} onToggle={(kind) => onChange({ kind })} />
        </Field>
        <Field label="Título" htmlFor="note-title" error={errors.title} hint={`${note.title.length} de ${TITLE_LIMIT}`}>
          <input
            id="note-title"
            value={note.title}
            maxLength={TITLE_LIMIT}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="Ya puedes prestar deportistas"
            className={cn(INPUT, 'h-12')}
          />
        </Field>
        <Field label="Qué cambió" htmlFor="note-body" error={errors.body} hint={`Cuéntalo como se lo dirías a un club. ${note.body.length} de ${BODY_LIMIT}`}>
          <textarea
            id="note-body"
            value={note.body}
            maxLength={BODY_LIMIT}
            rows={4}
            onChange={(e) => onChange({ body: e.target.value })}
            placeholder="Presta un deportista a otro club para un torneo, sin sacarlo del tuyo."
            className={cn(INPUT, 'resize-y py-3')}
          />
        </Field>
        <Field label="Imagen (opcional)" hint="Horizontal, JPG, PNG o WebP. Máximo 5 MB.">
          <ImageField imageUrl={note.imageUrl} onChange={(imageUrl) => onChange({ imageUrl })} />
        </Field>
      </Card>

      <Card className="space-y-5 p-5 sm:p-6">
        <Field label="Quién la ve" error={errors.audiences}>
          <ChipGroup
            multiple
            label="Quién la ve"
            options={AUDIENCES}
            selected={note.audiences}
            onToggle={(value) => onChange({ audiences: toggled(note.audiences, value) })}
          />
        </Field>
        <Field label="Dónde sale" error={errors.platforms}>
          <ChipGroup
            multiple
            label="Dónde sale"
            options={PLATFORMS}
            selected={note.platforms}
            onToggle={(value) => onChange({ platforms: toggled(note.platforms, value) })}
          />
        </Field>
        {note.platforms.includes('APP') && (
          <Field
            label="Desde qué versión de la app (opcional)"
            htmlFor="note-version"
            error={errors.minAppVersion}
            hint="Quien tenga una versión anterior no la ve. Vacío: todos."
          >
            <input
              id="note-version"
              value={note.minAppVersion ?? ''}
              inputMode="decimal"
              maxLength={11}
              onChange={(e) => onChange({ minAppVersion: e.target.value.trim() || null })}
              placeholder="1.2.8"
              className={cn(INPUT, 'h-12 max-w-[10rem]')}
            />
          </Field>
        )}
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-bg p-4">
          <input
            type="checkbox"
            checked={note.featured}
            onChange={(e) => onChange({ featured: e.target.checked })}
            className="mt-0.5 h-5 w-5 shrink-0 accent-primary-hover"
          />
          <span>
            <span className="block text-sm font-semibold text-text">Es importante</span>
            <span className="block text-xs text-text-secondary">Sale una vez en una ventana al entrar. Las demás solo encienden el punto rojo.</span>
          </span>
        </label>
      </Card>

      <Card className="space-y-5 p-5 sm:p-6">
        <Field label="Botón (opcional)" hint="A dónde lleva. Si alguien no puede entrar a esa pantalla, no le sale el botón.">
          <ChipGroup
            label="A dónde lleva el botón"
            options={TARGETS}
            selected={note.actionTarget ? [note.actionTarget] : []}
            onToggle={pickTarget}
          />
        </Field>
        {note.actionTarget === 'LINK' && (
          <Field label="Link" htmlFor="note-url" error={errors.actionUrl}>
            <input
              id="note-url"
              type="url"
              inputMode="url"
              value={note.actionUrl ?? ''}
              onChange={(e) => onChange({ actionUrl: e.target.value.trim() || null })}
              placeholder="https://youtube.com/…"
              className={cn(INPUT, 'h-12')}
            />
          </Field>
        )}
        {note.actionTarget && (
          <Field label="Texto del botón" htmlFor="note-action">
            <input
              id="note-action"
              value={note.actionLabel ?? ''}
              maxLength={ACTION_LABEL_LIMIT}
              onChange={(e) => onChange({ actionLabel: e.target.value || null })}
              placeholder={DEFAULT_ACTION_LABEL}
              className={cn(INPUT, 'h-12')}
            />
          </Field>
        )}
      </Card>
    </div>
  );
}

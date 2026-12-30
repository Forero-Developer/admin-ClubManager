import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Option } from '../release-notes.constants';

interface ChipGroupProps<T extends string> {
  label: string;
  options: Option<T>[];
  selected: T[];
  onToggle: (value: T) => void;
  /** Se pueden marcar varias: muestra el chulo */
  multiple?: boolean;
}

/** Opciones a la vista, un toque para elegir. */
export function ChipGroup<T extends string>({ label, options, selected, onToggle, multiple }: ChipGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(({ value, label: text }) => {
        const active = selected.includes(value);
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(value)}
            className={cn(
              'inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition',
              active
                ? 'bg-primary-light text-text ring-2 ring-inset ring-primary'
                : 'bg-surface text-text-secondary ring-1 ring-inset ring-border hover:text-text',
            )}
          >
            {multiple && active && <Check size={15} className="text-primary-hover" />}
            {text}
          </button>
        );
      })}
    </div>
  );
}

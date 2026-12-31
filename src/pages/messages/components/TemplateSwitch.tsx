import * as Switch from '@radix-ui/react-switch';

interface TemplateSwitchProps {
  on: boolean;
  disabled: boolean;
  label: string;
  onChange: (on: boolean) => void;
}

/** Encender o apagar de un toque, con área táctil de 44 px. */
export function TemplateSwitch({ on, disabled, label, onChange }: TemplateSwitchProps) {
  return (
    <Switch.Root
      checked={on}
      disabled={disabled}
      onCheckedChange={onChange}
      aria-label={label}
      className="group flex h-11 w-14 shrink-0 items-center justify-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40"
    >
      <span className="flex h-7 w-12 items-center rounded-full bg-slate-300 p-0.5 transition-colors group-data-[state=checked]:bg-primary-hover">
        <Switch.Thumb className="block h-6 w-6 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-5" />
      </span>
    </Switch.Root>
  );
}

import type { ReactNode } from 'react';

interface FieldProps {
  label: string;
  hint?: ReactNode;
  error?: string;
  /** id del campo, si es uno solo */
  htmlFor?: string;
  children: ReactNode;
}

/** Nombre del dato, el campo y, debajo, la ayuda o lo que falta. */
export function Field({ label, hint, error, htmlFor, children }: FieldProps) {
  return (
    <div>
      {htmlFor ? (
        <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-text">{label}</label>
      ) : (
        <p className="mb-2 text-sm font-semibold text-text">{label}</p>
      )}
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs font-medium text-danger">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-text-secondary">{hint}</p>
      )}
    </div>
  );
}

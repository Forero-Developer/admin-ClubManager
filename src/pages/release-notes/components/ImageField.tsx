import { useRef, type ChangeEvent } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useUploadReleaseNoteImage } from '../hooks/useReleaseNotes';

const ACCEPTED = 'image/jpeg,image/png,image/webp';
const MAX_BYTES = 5 * 1024 * 1024;

interface ImageFieldProps {
  imageUrl: string | null;
  onChange: (imageUrl: string | null) => void;
}

export function ImageField({ imageUrl, onChange }: ImageFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const upload = useUploadReleaseNoteImage();

  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > MAX_BYTES) {
      toast.error('La imagen pesa más de 5 MB. Prueba con una más liviana.');
      return;
    }
    upload.mutate(file, { onSuccess: (result) => onChange(result.imageUrl) });
  };

  return (
    <div className="flex items-center gap-3">
      <input ref={input} type="file" accept={ACCEPTED} onChange={pick} className="hidden" aria-label="Imagen de la novedad" />
      <button
        type="button"
        onClick={() => input.current?.click()}
        disabled={upload.isPending}
        className="flex aspect-video w-44 shrink-0 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-2xl border-2 border-dashed border-border bg-bg text-xs font-medium text-text-secondary transition hover:border-primary/50 hover:text-text disabled:opacity-60"
      >
        {upload.isPending ? (
          <Loader2 size={22} className="animate-spin" />
        ) : imageUrl ? (
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <>
            <ImagePlus size={22} />
            Subir imagen
          </>
        )}
      </button>
      {imageUrl && !upload.isPending && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="inline-flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-text-secondary transition hover:bg-rose-50 hover:text-rose-700"
        >
          <Trash2 size={16} /> Quitar
        </button>
      )}
    </div>
  );
}

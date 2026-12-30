import { Link } from 'react-router-dom';
import { ChevronRight, Eye, GitMerge, Sparkles, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { formatDate, formatRelative } from '@/lib/format';
import type { ReleaseNote } from '@/services/release-notes/release-notes.types';
import { AUDIENCES, PLATFORMS, kindOf, labelsOf } from '../release-notes.constants';

export function ReleaseNoteCard({ note }: { note: ReleaseNote }) {
  const kind = kindOf(note.kind);
  return (
    <Link
      to={`/release-notes/${note.id}`}
      className="flex items-center gap-4 rounded-2xl border border-border/70 bg-surface p-3 transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:p-4"
    >
      {note.imageUrl ? (
        <img src={note.imageUrl} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover sm:w-28" />
      ) : (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary-hover sm:w-28">
          <Sparkles size={22} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={note.publishedAt ? 'success' : 'neutral'} dot>{note.publishedAt ? 'Publicada' : 'Borrador'}</Badge>
          <Badge tone={kind.tone}>{kind.label}</Badge>
          {note.featured && (
            <Badge tone="warning"><Star size={11} /> Importante</Badge>
          )}
          {note.sources.length > 0 && (
            <Badge title="Se creó sola al mergear un PR"><GitMerge size={11} /> GitHub</Badge>
          )}
        </div>
        <p className="mt-1.5 truncate font-semibold text-text">{note.title}</p>
        <p className="truncate text-xs text-text-secondary">
          {labelsOf(AUDIENCES, note.audiences).join(', ')} · {labelsOf(PLATFORMS, note.platforms).join(' y ')}
        </p>
        <p className="mt-1 flex items-center gap-1 text-xs text-text-secondary">
          {note.publishedAt ? (
            <>
              {formatDate(note.publishedAt)} · <Eye size={13} /> {note.readCount === 1 ? 'La vio 1 persona' : `La vieron ${note.readCount} personas`}
            </>
          ) : (
            `Editada ${formatRelative(note.updatedAt)}`
          )}
        </p>
      </div>
      <ChevronRight size={18} className="shrink-0 text-text-secondary/60" />
    </Link>
  );
}

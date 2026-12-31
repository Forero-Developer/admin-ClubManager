import { useState } from 'react';
import { MessageCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/Card';
import { formatDateTime } from '@/lib/format';
import type { MessageTemplate, MessageTemplates } from '@/services/message-templates/message-templates.types';
import { OtherTemplates } from './components/OtherTemplates';
import { TemplateCard } from './components/TemplateCard';
import { TemplateEditor } from './components/TemplateEditor';
import { useMessageTemplates, useReorderTemplates, useSyncTemplates, useUpdateTemplate } from './hooks/useMessageTemplates';

/** Los mensajes de WhatsApp que los clubes pueden enviar para recordar pagos. */
export function MessagesPage() {
  const { data, isLoading, isError, refetch } = useMessageTemplates();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-text">Mensajes</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Los recordatorios de pago que los clubes envían por WhatsApp. Lo que cambies aquí lo ven de una, sin publicar nada.
        </p>
      </div>

      {isLoading && (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-96 animate-pulse rounded-2xl bg-border/40" />
          ))}
        </div>
      )}

      {isError && (
        <div className="space-y-3">
          <EmptyState icon={<MessageCircle size={22} />} title="No se pudo cargar" description="Revisa la conexión e intenta de nuevo." />
          <Button variant="outline" onClick={() => refetch()} className="h-11 w-full rounded-xl">
            Reintentar
          </Button>
        </div>
      )}

      {data && <TemplateList data={data} />}
    </div>
  );
}

function TemplateList({ data: { templates, connected, syncedAt } }: { data: MessageTemplates }) {
  const [editing, setEditing] = useState<MessageTemplate | null>(null);
  const sync = useSyncTemplates();
  const update = useUpdateTemplate();
  const reorder = useReorderTemplates();
  const busy = sync.isPending || update.isPending || reorder.isPending;

  const reminders = templates.filter((t) => !t.reserved);
  const others = templates.filter((t) => t.reserved);

  const swap = (i: number, j: number) => {
    const ids = reminders.map((t) => t.id);
    [ids[i], ids[j]] = [ids[j], ids[i]];
    reorder.mutate(ids);
  };

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          onClick={() => sync.mutate(undefined, { onSuccess: () => toast.success('Mensajes actualizados desde WhatsApp') })}
          disabled={!connected || busy}
          isLoading={sync.isPending}
          className="h-11 rounded-xl px-6"
        >
          {!sync.isPending && <RefreshCw size={16} className="mr-2" />} Traer de WhatsApp
        </Button>
        <p className="text-sm text-text-secondary">
          {syncedAt ? `Última vez: ${formatDateTime(syncedAt)}` : 'Trae los textos y si WhatsApp ya los aprobó.'}
        </p>
      </div>

      {!connected && (
        <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Para traerlos falta <strong>WHATSAPP_BUSINESS_ACCOUNT_ID</strong> en el servidor. Mientras tanto puedes encender y apagar los que ya están.
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {reminders.map((template, i) => (
          <TemplateCard
            key={template.id}
            template={template}
            busy={busy}
            onToggle={(enabled) => update.mutate({ id: template.id, enabled })}
            onEdit={() => setEditing(template)}
            onUp={i > 0 ? () => swap(i, i - 1) : undefined}
            onDown={i < reminders.length - 1 ? () => swap(i, i + 1) : undefined}
          />
        ))}
      </div>

      {others.length > 0 && <OtherTemplates templates={others} />}

      {editing && <TemplateEditor template={editing} onClose={() => setEditing(null)} />}
    </>
  );
}

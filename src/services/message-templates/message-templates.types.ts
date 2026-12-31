/** Lo que sabemos de cada familia y puede ir en un mensaje. */
export type TemplateField = 'Club' | 'Deportista' | 'Acudiente' | 'Concepto' | 'Valor' | 'Fecha';

/** UNKNOWN: nunca se ha consultado. MISSING: ya no está en WhatsApp. */
export type TemplateStatus = 'APPROVED' | 'PENDING' | 'REJECTED' | 'PAUSED' | 'DISABLED' | 'MISSING' | 'UNKNOWN';

export interface MessageTemplate {
  /** Nombre en WhatsApp */
  id: string;
  language: string;
  status: TemplateStatus;
  header: string | null;
  /** Con sus espacios: {{1}}, {{2}}… */
  text: string;
  footer: string | null;
  /** Cómo la ven los clubes */
  name: string;
  description: string;
  enabled: boolean;
  /** Qué dato va en cada espacio: { "1": "Club" } */
  fields: Record<string, TemplateField>;
  /** Los espacios del texto, en orden */
  holes: string[];
  /** Por qué no se puede encender */
  blocker: string | null;
  /** Por qué no se toca: no es para recordar pagos. Un servidor anterior no lo manda */
  reserved?: string | null;
}

export interface MessageTemplates {
  /** Si el servidor puede traerlas de WhatsApp */
  connected: boolean;
  syncedAt: string | null;
  templates: MessageTemplate[];
}

export type TemplateChanges = Partial<Pick<MessageTemplate, 'name' | 'description' | 'enabled' | 'fields'>>;

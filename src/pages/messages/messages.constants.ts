import type { StatusMeta } from '@/lib/status';
import type { TemplateField, TemplateStatus } from '@/services/message-templates/message-templates.types';

export const TEMPLATE_STATUS: Record<TemplateStatus, StatusMeta> = {
  APPROVED: { label: 'Aprobado', tone: 'success', description: 'WhatsApp deja enviarlo' },
  PENDING: { label: 'En revisión', tone: 'warning', description: 'WhatsApp todavía lo está revisando' },
  REJECTED: { label: 'Rechazado', tone: 'danger', description: 'WhatsApp no lo aprobó' },
  PAUSED: { label: 'Pausado', tone: 'warning', description: 'WhatsApp lo pausó por mala calificación' },
  DISABLED: { label: 'Bloqueado', tone: 'danger', description: 'WhatsApp ya no deja enviarlo' },
  MISSING: { label: 'No está en WhatsApp', tone: 'neutral' },
  UNKNOWN: { label: 'Sin consultar', tone: 'neutral', description: 'Tráelo de WhatsApp para ver su estado' },
};

/** Qué dato puede ir en cada espacio, con un ejemplo para la vista previa. */
export const FIELD_EXAMPLES: Record<TemplateField, string> = {
  Club: 'Estrellas FC',
  Deportista: 'Camila Zapata',
  Acudiente: 'Marta Zapata',
  Concepto: 'Mensualidad de enero',
  Valor: '$ 120.000',
  Fecha: '5 de enero de 2027',
};

export const FIELDS = Object.keys(FIELD_EXAMPLES) as TemplateField[];

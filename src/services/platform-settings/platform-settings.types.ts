export interface SupportSettings {
  /** WhatsApp con indicativo: "+573001234567" */
  whatsapp: string;
  /** null = nadie lo ha cambiado: es el número por defecto */
  updatedAt: string | null;
}

export interface PlatformSettings {
  support: SupportSettings;
}

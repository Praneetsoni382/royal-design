/**
 * ROYAL HOUSE DESIGN — Studio Configuration
 *
 * IMPORTANT: No fake or fabricated business information is included here.
 * Populate these fields with your official, verified studio details when ready.
 * Every page (Header, Footer, Contact, Consultation Form, WhatsApp shortcut)
 * reads directly from this single configuration file.
 */

export interface SocialLinkConfig {
  id: 'instagram' | 'facebook' | 'youtube' | 'linkedin' | 'pinterest';
  label: string;
  /** Full https:// URL. Leave empty string "" until official profile exists. */
  url: string;
}

export interface StudioConfig {
  brandName: string;
  tagline: string;
  /** Official display phone number, e.g. "+91 XXXXX XXXXX". Leave "" until configured. */
  phone: string;
  /** Official WhatsApp number with country code, digits only, e.g. "919876543210". Leave "" until configured. */
  whatsappNumber: string;
  /** Official studio email address. Leave "" until configured. */
  email: string;
  /** Official studio address lines. Leave empty array [] until configured. */
  addressLines: string[];
  /** Google Maps / OpenStreetMap embed URL (iframe src). Leave "" until configured. */
  mapEmbedUrl: string;
  /** Direct external maps link. Leave "" until configured. */
  mapExternalUrl: string;
  /** Business hours rows. Leave empty array [] until configured. */
  businessHours: Array<{ days: string; hours: string }>;
  /** Optional form backend endpoint (POST JSON). Leave "" to use the honest WhatsApp fallback flow. */
  formEndpoint: string;
  /** Social media profiles. Only entries with non-empty URLs render as active links. */
  socialLinks: SocialLinkConfig[];
}

export const STUDIO_CONFIG: StudioConfig = {
  brandName: 'Royal House Design',
  tagline: 'Where Architecture Meets Elegance.',
  phone: '+919752615065',
  whatsappNumber: '919752615065',
  email: 'team.royalhousedesign@gmail.com',
  addressLines: [
    '206 Vibrant Business Tower',
    'Manorama Ganj, AB Road',
    'Indore 452001',
  ],
  mapEmbedUrl: '',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=206+Vibrant+Business+Tower+Manorama+Ganj+AB+Road+Indore+452001',
  businessHours: [],
  formEndpoint: '',
  socialLinks: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'facebook', label: 'Facebook', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'pinterest', label: 'Pinterest', url: '' },
  ],
};

export function hasWhatsAppConfigured(): boolean {
  return STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '').length >= 8;
}

export function hasAnyContactConfigured(): boolean {
  return Boolean(
    STUDIO_CONFIG.phone.trim() ||
      STUDIO_CONFIG.email.trim() ||
      STUDIO_CONFIG.addressLines.length > 0 ||
      hasWhatsAppConfigured()
  );
}

import { STUDIO_CONFIG, hasWhatsAppConfigured } from '../config/studioConfig';

export interface ConsultationPayload {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  plotSize: string;
  designStyle: string;
  city: string;
  description: string;
}

export function buildRequirementMessage(data: ConsultationPayload): string {
  const lines = [
    `Hello Royal House Design,`,
    ``,
    `I would like to start a design consultation. Here are my project requirements:`,
    ``,
    `• Name: ${data.name.trim() || 'Not specified'}`,
    `• Phone: ${data.phone.trim() || 'Not specified'}`,
    `• Email: ${data.email.trim() || 'Not specified'}`,
    `• Project Type: ${data.projectType || 'Not specified'}`,
    `• Property / Plot Size: ${data.plotSize.trim() || 'Not yet finalized'}`,
    `• Preferred Design Style: ${data.designStyle || 'Undecided'}`,
    `• City / Location: ${data.city.trim() || 'Not specified'}`,
    ``,
    `Project Description:`,
    data.description.trim() || 'To be discussed.',
  ];
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!hasWhatsAppConfigured()) return null;
  const digits = STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(topic = 'architectural and interior design services'): string | null {
  return buildWhatsAppUrl(
    `Hello Royal House Design, I would like to inquire about ${topic}.`
  );
}

export function downloadSummaryFile(data: ConsultationPayload, message: string): void {
  const blob = new Blob([message], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (data.name || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  a.href = url;
  a.download = `royal-house-design-inquiry-${safeName}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

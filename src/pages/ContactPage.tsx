import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { STUDIO_CONFIG, hasWhatsAppConfigured } from '../config/studioConfig';
import { buildQuickWhatsAppUrl } from '../lib/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact & Consultation',
    'Start your residential, interior, elevation, or floor-planning inquiry with Royal House Design.'
  );

  const [searchParams] = useSearchParams();
  const presetService = searchParams.get('service') || '';
  const presetStyle = searchParams.get('style') || '';
  const presetTopic = searchParams.get('topic') || '';

  const defaultDesc = presetTopic
    ? `I would like to discuss a design direction similar to: ${presetTopic}.`
    : '';

  const quickWaUrl = buildQuickWhatsAppUrl();
  const activeSocials = STUDIO_CONFIG.socialLinks.filter((s) => s.url.trim().length > 0);

  return (
    <div className="bg-white text-[#263746] min-h-[82vh]">
      <section className="py-14 sm:py-18 bg-[#EFFBF9] border-b border-[#E5ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#079B91] mb-2">
            Connect With Studio
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#263746]">
            Contact &amp; <span className="teal-gradient-text">Consultation</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#657582] max-w-2xl leading-relaxed">
            Reach out to Royal House Design for residential architecture, front elevations, floor planning, and interior design consultations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Consultation Form */}
        <ConsultationForm
          defaultProjectType={presetService}
          defaultStyle={presetStyle}
          defaultDescription={defaultDesc}
        />

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Phone */}
          <div className="arch-card rounded-2xl p-6">
            <span className="w-11 h-11 rounded-xl bg-[#EFFBF9] text-[#079B91] flex items-center justify-center mb-4">
              <Phone className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-[#263746]">Phone</h2>
            {STUDIO_CONFIG.phone.trim() ? (
              <a
                href={`tel:${STUDIO_CONFIG.phone.replace(/\s+/g, '')}`}
                className="mt-2 inline-block text-sm font-semibold text-[#079B91] hover:underline"
              >
                {STUDIO_CONFIG.phone}
              </a>
            ) : (
              <p className="mt-2 text-xs text-[#657582]">Not configured yet.</p>
            )}
          </div>

          {/* Email */}
          <div className="arch-card rounded-2xl p-6">
            <span className="w-11 h-11 rounded-xl bg-[#EFFBF9] text-[#079B91] flex items-center justify-center mb-4">
              <Mail className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-[#263746]">Email</h2>
            {STUDIO_CONFIG.email.trim() ? (
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="mt-2 inline-block text-sm font-semibold text-[#079B91] hover:underline break-all"
              >
                {STUDIO_CONFIG.email}
              </a>
            ) : (
              <p className="mt-2 text-xs text-[#657582]">Not configured yet.</p>
            )}
          </div>

          {/* WhatsApp */}
          <div className="arch-card rounded-2xl p-6">
            <span className="w-11 h-11 rounded-xl bg-[#EFFBF9] text-[#1DA851] flex items-center justify-center mb-4">
              <MessageCircle className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-[#263746]">WhatsApp</h2>
            {hasWhatsAppConfigured() && quickWaUrl ? (
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1DA851] hover:bg-[#178d44] text-white text-xs font-semibold transition-colors"
              >
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <p className="mt-2 text-xs text-[#657582]">Not configured yet.</p>
            )}
          </div>

          {/* Address */}
          <div className="arch-card rounded-2xl p-6 md:col-span-2 lg:col-span-2">
            <span className="w-11 h-11 rounded-xl bg-[#EFFBF9] text-[#079B91] flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-[#263746]">Studio Address</h2>
            {STUDIO_CONFIG.addressLines.length > 0 ? (
              <div className="mt-2 space-y-3">
                <address className="not-italic text-sm text-[#657582] space-y-0.5 leading-relaxed">
                  {STUDIO_CONFIG.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                {STUDIO_CONFIG.mapExternalUrl.trim() && (
                  <a
                    href={STUDIO_CONFIG.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#079B91] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#657582]">Address pending.</p>
            )}
          </div>

          {/* Business Hours / Social */}
          <div className="arch-card rounded-2xl p-6">
            <span className="w-11 h-11 rounded-xl bg-[#EFFBF9] text-[#079B91] flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-[#263746]">
              {activeSocials.length > 0 ? 'Social & Hours' : 'Studio Hours'}
            </h2>
            {STUDIO_CONFIG.businessHours.length > 0 ? (
              <ul className="mt-2 space-y-1.5 text-sm text-[#657582]">
                {STUDIO_CONFIG.businessHours.map((row) => (
                  <li key={row.days} className="flex justify-between gap-2">
                    <span className="text-[#263746] font-medium">{row.days}</span>
                    <span>{row.hours}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-[#657582]">
                Available by appointment — call or WhatsApp to schedule a consultation.
              </p>
            )}
            {activeSocials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5ECEF] text-xs font-semibold text-[#079B91] hover:bg-[#EFFBF9]"
                  >
                    <span>{s.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

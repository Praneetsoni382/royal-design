import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
} from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { STUDIO_CONFIG, hasAnyContactConfigured, hasWhatsAppConfigured } from '../config/studioConfig';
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
    <div className="bg-[#1B0408] text-[#F4E9D8] min-h-[82vh]">
      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#2D080E] to-[#1D0408] border-b border-[#DFB977]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DFB977] mb-2">
            Connect With Studio
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#FBF6EE]">
            Contact &amp; <span className="gold-gradient-text">Consultation</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F4E9D8]/78 max-w-2xl leading-relaxed">
            Every contact field below is driven strictly by <code className="text-[#EBD09B]">src/config/studioConfig.ts</code> so zero unverified or fabricated business details are displayed.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {!hasAnyContactConfigured() && (
          <div className="rounded-2xl bg-[#340A12]/80 border border-[#DFB977]/35 p-4 sm:p-5 flex items-start gap-3">
            <Settings className="w-5 h-5 text-[#DFB977] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#F4E9D8]/85 leading-relaxed">
              <strong className="text-[#EBD09B]">Studio Contact Setup Pending:</strong> Official phone, email, address, WhatsApp number, map embed URL, social links, and business hours are intentionally left blank until you fill them in <code className="text-[#EBD09B]">src/config/studioConfig.ts</code>.
            </p>
          </div>
        )}

        {/* Consultation Form */}
        <ConsultationForm
          defaultProjectType={presetService}
          defaultStyle={presetStyle}
          defaultDescription={defaultDesc}
        />

        {/* Configurable Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Phone */}
          <div className="rounded-2xl mehroon-card p-6">
            <Phone className="w-5 h-5 text-[#DFB977] mb-3" />
            <h2 className="font-display text-2xl text-[#FBF6EE]">Phone</h2>
            {STUDIO_CONFIG.phone.trim() ? (
              <a
                href={`tel:${STUDIO_CONFIG.phone.replace(/\s+/g, '')}`}
                className="mt-2 inline-block text-sm text-[#EBD09B] hover:underline"
              >
                {STUDIO_CONFIG.phone}
              </a>
            ) : (
              <p className="mt-2 text-xs text-[#F4E9D8]/58 italic">
                Not configured yet — set <code className="text-[#EBD09B]/85">phone</code> in studioConfig.ts.
              </p>
            )}
          </div>

          {/* Email */}
          <div className="rounded-2xl mehroon-card p-6">
            <Mail className="w-5 h-5 text-[#DFB977] mb-3" />
            <h2 className="font-display text-2xl text-[#FBF6EE]">Email</h2>
            {STUDIO_CONFIG.email.trim() ? (
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="mt-2 inline-block text-sm text-[#EBD09B] hover:underline break-all"
              >
                {STUDIO_CONFIG.email}
              </a>
            ) : (
              <p className="mt-2 text-xs text-[#F4E9D8]/58 italic">
                Not configured yet — set <code className="text-[#EBD09B]/85">email</code> in studioConfig.ts.
              </p>
            )}
          </div>

          {/* WhatsApp */}
          <div className="rounded-2xl mehroon-card p-6">
            <MessageCircle className="w-5 h-5 text-[#DFB977] mb-3" />
            <h2 className="font-display text-2xl text-[#FBF6EE]">WhatsApp</h2>
            {hasWhatsAppConfigured() && quickWaUrl ? (
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1e8e4d] text-white text-xs font-semibold"
              >
                <span>Open Official WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <p className="mt-2 text-xs text-[#F4E9D8]/58 italic">
                Not configured yet — set <code className="text-[#EBD09B]/85">whatsappNumber</code> (digits only) in studioConfig.ts.
              </p>
            )}
          </div>

          {/* Address */}
          <div className="rounded-2xl mehroon-card p-6">
            <MapPin className="w-5 h-5 text-[#DFB977] mb-3" />
            <h2 className="font-display text-2xl text-[#FBF6EE]">Studio Address</h2>
            {STUDIO_CONFIG.addressLines.length > 0 ? (
              <address className="not-italic mt-2 text-sm text-[#F4E9D8]/85 space-y-0.5">
                {STUDIO_CONFIG.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            ) : (
              <p className="mt-2 text-xs text-[#F4E9D8]/58 italic">
                Not configured yet — add lines to <code className="text-[#EBD09B]/85">addressLines</code>.
              </p>
            )}
          </div>

          {/* Business Hours */}
          <div className="rounded-2xl mehroon-card p-6">
            <Clock className="w-5 h-5 text-[#DFB977] mb-3" />
            <h2 className="font-display text-2xl text-[#FBF6EE]">Business Hours</h2>
            {STUDIO_CONFIG.businessHours.length > 0 ? (
              <ul className="mt-2 space-y-1.5 text-sm text-[#F4E9D8]/85">
                {STUDIO_CONFIG.businessHours.map((row) => (
                  <li key={row.days} className="flex justify-between gap-2">
                    <span className="text-[#EBD09B]">{row.days}</span>
                    <span>{row.hours}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-[#F4E9D8]/58 italic">
                Not configured yet — populate <code className="text-[#EBD09B]/85">businessHours</code>.
              </p>
            )}
          </div>

          {/* Social Links */}
          <div className="rounded-2xl mehroon-card p-6">
            <ExternalLink className="w-5 h-5 text-[#DFB977] mb-3" />
            <h2 className="font-display text-2xl text-[#FBF6EE]">Social Media</h2>
            {activeSocials.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DFB977]/40 text-xs text-[#EBD09B] hover:bg-[#DFB977]/12"
                  >
                    <span>{s.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#F4E9D8]/58 italic">
                Not configured yet — add official profile URLs to <code className="text-[#EBD09B]/85">socialLinks</code>.
              </p>
            )}
          </div>
        </div>

        {/* Configurable Map Slot */}
        <div className="rounded-3xl overflow-hidden mehroon-surface">
          {STUDIO_CONFIG.mapEmbedUrl.trim() ? (
            <iframe
              title="Studio Location Map"
              src={STUDIO_CONFIG.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[320px] sm:h-[380px] border-0"
            />
          ) : (
            <div className="h-[220px] sm:h-[260px] blueprint-grid-dark flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-8 h-8 text-[#DFB977]/80 mb-3" />
              <p className="font-display text-2xl text-[#EBD09B]">Studio Map Slot</p>
              <p className="text-xs text-[#F4E9D8]/68 mt-1.5 max-w-md">
                Add your verified Google Maps or OpenStreetMap embed URL to <code className="text-[#EBD09B]">mapEmbedUrl</code> in <code className="text-[#EBD09B]">src/config/studioConfig.ts</code>.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

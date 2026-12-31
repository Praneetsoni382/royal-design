import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES } from '../config/servicesConfig';
import { STUDIO_CONFIG, hasWhatsAppConfigured } from '../config/studioConfig';

export const Footer: React.FC = () => {
  const activeSocials = STUDIO_CONFIG.socialLinks.filter((s) => s.url.trim().length > 0);

  return (
    <footer className="bg-[#160306] border-t border-[#DFB977]/25 text-[#F4E9D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="font-display italic text-[#EBD09B]/90 text-lg">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#F4E9D8]/68 leading-relaxed">
              A digital showroom for residential, architectural, interior, elevation, and floor planning design enquiries.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB977] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Studio' },
                { to: '/projects', label: 'Portfolio Showroom' },
                { to: '/elevations', label: 'Elevation Explorer' },
                { to: '/floor-plans', label: 'Floor Plan Explorer' },
                { to: '/preview-360', label: '360° Floor Preview' },
                { to: '/contact', label: 'Contact & Consultation' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#F4E9D8]/75 hover:text-[#EBD09B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB977] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.galleryRoute}
                    className="text-[#F4E9D8]/75 hover:text-[#EBD09B] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-[#EBD09B] underline underline-offset-4 hover:text-[#F5E2BC]"
                >
                  View all 9 services
                </Link>
              </li>
            </ul>
          </div>

          {/* Get In Touch (Honest Configurable State) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB977] mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#F4E9D8]/78">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#DFB977] mt-0.5 shrink-0" />
                {STUDIO_CONFIG.phone.trim() ? (
                  <a href={`tel:${STUDIO_CONFIG.phone.replace(/\s+/g, '')}`} className="hover:text-[#EBD09B]">
                    {STUDIO_CONFIG.phone}
                  </a>
                ) : (
                  <span className="text-[#F4E9D8]/52 italic">Phone number pending configuration</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#DFB977] mt-0.5 shrink-0" />
                {STUDIO_CONFIG.email.trim() ? (
                  <a href={`mailto:${STUDIO_CONFIG.email}`} className="hover:text-[#EBD09B] break-all">
                    {STUDIO_CONFIG.email}
                  </a>
                ) : (
                  <span className="text-[#F4E9D8]/52 italic">Email address pending configuration</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFB977] mt-0.5 shrink-0" />
                {STUDIO_CONFIG.addressLines.length > 0 ? (
                  <span>{STUDIO_CONFIG.addressLines.join(', ')}</span>
                ) : (
                  <span className="text-[#F4E9D8]/52 italic">Studio address pending configuration</span>
                )}
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-[#DFB977]/15">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#DFB977]/85 mb-2">
                Social Channels
              </p>
              {activeSocials.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {activeSocials.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#DFB977]/35 text-xs text-[#EBD09B] hover:bg-[#DFB977]/12"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#F4E9D8]/48 italic">
                  Official links configurable in <code className="text-[#EBD09B]/80">studioConfig.ts</code>
                </p>
              )}
              {!hasWhatsAppConfigured() && (
                <p className="text-[11px] text-[#F4E9D8]/45 mt-2">
                  WhatsApp shortcut redirects to inquiry preparation until an official number is added.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DFB977]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F4E9D8]/58">
          <p>&copy; {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Digital showroom template — conceptual visuals shown until verified studio assets are supplied.
          </p>
        </div>
      </div>
    </footer>
  );
};

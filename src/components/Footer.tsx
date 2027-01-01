import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES } from '../config/servicesConfig';
import { STUDIO_CONFIG } from '../config/studioConfig';

export const Footer: React.FC = () => {
  const activeSocials = STUDIO_CONFIG.socialLinks.filter((s) => s.url.trim().length > 0);

  return (
    <footer className="bg-[#0F2730] border-t-4 border-[#079B91] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-[#77D5CA] font-medium text-base">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="text-sm text-white/72 leading-relaxed">
              Modern residential architecture, elevation design, interior spaces, and functional floor planning shaped around your plot.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#77D5CA] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Studio' },
                { to: '/projects', label: 'Portfolio Showroom' },
                { to: '/elevations', label: 'Elevation Explorer' },
                { to: '/floor-plans', label: 'Floor Plan Explorer' },
                { to: '/preview-360', label: '360° Virtual Tour' },
                { to: '/contact', label: 'Contact & Consultation' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/78 hover:text-[#77D5CA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#77D5CA] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.galleryRoute}
                    className="text-white/78 hover:text-[#77D5CA] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-[#77D5CA] font-semibold underline underline-offset-4 hover:text-white"
                >
                  View all services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#77D5CA] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-white/82">
              {STUDIO_CONFIG.phone.trim() && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#35B9AD] mt-0.5 shrink-0" />
                  <a
                    href={`tel:${STUDIO_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#77D5CA] transition-colors"
                  >
                    {STUDIO_CONFIG.phone}
                  </a>
                </li>
              )}
              {STUDIO_CONFIG.email.trim() && (
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#35B9AD] mt-0.5 shrink-0" />
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="hover:text-[#77D5CA] break-all transition-colors"
                  >
                    {STUDIO_CONFIG.email}
                  </a>
                </li>
              )}
              {STUDIO_CONFIG.addressLines.length > 0 && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#35B9AD] mt-0.5 shrink-0" />
                  <span>{STUDIO_CONFIG.addressLines.join(', ')}</span>
                </li>
              )}
            </ul>

            {activeSocials.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/12">
                <div className="flex flex-wrap gap-2">
                  {activeSocials.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-white/20 text-xs text-[#D6F4EF] hover:bg-[#079B91] hover:border-[#079B91] transition-colors"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Architectural &amp; Interior Design Studio — Indore, India
          </p>
        </div>
      </div>
    </footer>
  );
};

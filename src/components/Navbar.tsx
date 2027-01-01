import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Download, Mail, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface NavbarProps {
  canInstall: boolean;
  onInstallClick: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/elevations', label: 'Elevations' },
  { to: '/floor-plans', label: 'Floor Plans' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ canInstall, onInstallClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim dark utility bar matching architectural studio reference */}
      {(STUDIO_CONFIG.email.trim() || STUDIO_CONFIG.phone.trim()) && (
        <div className="hidden sm:block bg-[#0F2730] text-white/95 text-[14px] sm:text-[14.5px] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              {STUDIO_CONFIG.email.trim() && (
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#77D5CA] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#35B9AD] shrink-0" />
                  <span>{STUDIO_CONFIG.email}</span>
                </a>
              )}
              {STUDIO_CONFIG.email.trim() && STUDIO_CONFIG.phone.trim() && (
                <span className="text-white/25" aria-hidden="true">|</span>
              )}
              {STUDIO_CONFIG.phone.trim() && (
                <a
                  href={`tel:${STUDIO_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#77D5CA] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#35B9AD] shrink-0" />
                  <span>{STUDIO_CONFIG.phone}</span>
                </a>
              )}
            </div>
            <Link
              to="/preview-360"
              className="text-[#D6F4EF] hover:text-white font-medium transition-colors whitespace-nowrap"
            >
              360° Virtual Tour
            </Link>
          </div>
        </div>
      )}

      {/* Primary Animated Teal Navigation Bar */}
      <div
        className={`relative transition-all duration-300 ${
          scrolled ? 'nav-teal-bar-scrolled' : 'nav-teal-bar'
        }`}
      >
        {/* Flowing top shimmering aqua rail */}
        <div className="nav-aqua-rail" aria-hidden="true" />
        {/* Continuous left-to-right ambient light sweep across header */}
        <div className="nav-aqua-sweep" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Royal House Design Home"
            className="nav-logo-aqua-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-lg shrink-0 transition-transform duration-300 hover:scale-[1.03]"
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link-underline px-2 xl:px-2.5 py-2 text-[15.5px] xl:text-[16.5px] 2xl:text-[17px] font-semibold tracking-[0.01em] transition-all duration-200 rounded-lg whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
                    isActive
                      ? 'bg-[#066968]/75 text-white shadow-inner'
                      : 'text-white/95 hover:text-white hover:bg-white/12 hover:-translate-y-[1px]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            {canInstall && (
              <button
                type="button"
                onClick={onInstallClick}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/40 text-white text-[15px] font-semibold hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
                aria-label="Install Royal House Design App"
              >
                <Download className="w-4 h-4" />
                <span>Install</span>
              </button>
            )}

            <Link
              to="/contact"
              className="btn-white-flash btn-shine group hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-[16px] font-bold whitespace-nowrap"
            >
              <Phone className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
              <span>Let&apos;s Talk</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/35 text-white hover:bg-white/15 transition-colors cursor-pointer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Counter-flowing bottom aqua hairline rail */}
        <div className="nav-aqua-rail-thin" aria-hidden="true" />
      </div>

      {/* Mobile / Tablet Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Navigation"
            className="lg:hidden overflow-hidden bg-white border-b border-[#E5ECEF] shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-[17px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EFFBF9] text-[#079B91]'
                        : 'text-[#263746] hover:bg-[#EFFBF9]/70 hover:text-[#079B91]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/preview-360"
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-[17px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EFFBF9] text-[#079B91]'
                      : 'text-[#263746] hover:bg-[#EFFBF9]/70 hover:text-[#079B91]'
                  }`
                }
              >
                360° Virtual Tour
              </NavLink>

              <div className="pt-3 mt-2 border-t border-[#E5ECEF] flex flex-wrap gap-2.5">
                <Link
                  to="/contact"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-[16px] font-semibold btn-teal"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {STUDIO_CONFIG.phone.trim() && (
                  <a
                    href={`tel:${STUDIO_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-[16px] font-semibold btn-outline-teal"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Us</span>
                  </a>
                )}
                {canInstall && (
                  <button
                    type="button"
                    onClick={onInstallClick}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-[#E5ECEF] text-[#263746] text-[16px] font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Install</span>
                  </button>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

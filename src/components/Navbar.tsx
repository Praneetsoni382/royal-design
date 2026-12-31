import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  canInstall: boolean;
  onInstallClick: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    <header
      className={`sticky top-0 z-50 transition-all duration-500 backdrop-blur-xl ${
        scrolled
          ? 'nav-immersive-scrolled shadow-[0_12px_36px_rgba(0,0,0,0.58)]'
          : 'nav-immersive shadow-[0_8px_28px_rgba(0,0,0,0.38)]'
      }`}
    >
      {/* Top animated gold horizon rail */}
      <div className="nav-gold-rail" aria-hidden="true" />
      {/* Continuous ambient golden sheen sweep across header */}
      <div className="nav-ambient-sweep" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="Royal House Design Home"
          className="nav-logo-glow group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB977] rounded-lg transition-transform duration-300 hover:scale-[1.03]"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link-fx px-3 py-2 text-[13.5px] font-medium tracking-wide transition-all duration-300 rounded-md whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB977] ${
                  isActive
                    ? 'text-[#F5E2BC] drop-shadow-[0_0_8px_rgba(223,185,119,0.45)]'
                    : 'text-[#F4E9D8]/85 hover:text-[#F5E2BC] hover:-translate-y-[1px]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#F5E2BC] to-transparent shadow-[0_0_10px_rgba(223,185,119,0.75)]"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {canInstall && (
            <button
              type="button"
              onClick={onInstallClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#DFB977]/45 text-[#EBD09B] text-xs font-medium hover:bg-[#DFB977]/15 hover:border-[#F5E2BC]/75 transition-all duration-300 whitespace-nowrap cursor-pointer"
              aria-label="Install Royal House Design App"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
          )}

          <Link
            to="/contact"
            className="cta-shine group hidden sm:inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-[13px] font-semibold gold-pill-btn whitespace-nowrap"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFB977]/40 text-[#EBD09B] hover:bg-[#DFB977]/15 hover:border-[#F5E2BC]/70 transition-all duration-300 cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Bottom counter-flowing gold hairline rail */}
      <div className="nav-gold-rail-thin" aria-hidden="true" />

      {/* Mobile / Tablet Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="lg:hidden overflow-hidden bg-[#1D0408] border-t border-[#DFB977]/20"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#3D0A12] text-[#EBD09B] border border-[#DFB977]/35'
                        : 'text-[#F4E9D8]/85 hover:bg-[#2E080F]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/preview-360"
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#3D0A12] text-[#EBD09B] border border-[#DFB977]/35'
                      : 'text-[#F4E9D8]/85 hover:bg-[#2E080F]'
                  }`
                }
              >
                360° Floor Preview
              </NavLink>
              <div className="pt-3 mt-2 border-t border-[#DFB977]/15 flex flex-wrap gap-2.5">
                <Link
                  to="/contact"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-semibold gold-pill-btn"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {canInstall && (
                  <button
                    type="button"
                    onClick={onInstallClick}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#DFB977]/45 text-[#EBD09B] text-sm font-medium cursor-pointer"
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

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Grid2X2, Home, Layers, PhoneCall } from 'lucide-react';

const ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/services', label: 'Services', icon: Compass, end: false },
  { to: '/projects', label: 'Projects', icon: Grid2X2, end: false },
  { to: '/floor-plans', label: 'Plans', icon: Layers, end: false },
  { to: '/contact', label: 'Contact', icon: PhoneCall, end: false },
];

export const BottomNav: React.FC = () => {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#E5ECEF] shadow-[0_-6px_24px_rgba(38,55,70,0.08)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
        {ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 text-[12px] font-semibold tracking-[0.01em] transition-colors focus:outline-none focus-visible:bg-[#EFFBF9] ${
                isActive ? 'text-[#079B91]' : 'text-[#657582] hover:text-[#079B91]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex items-center justify-center w-10 h-6 rounded-full transition-colors ${
                    isActive ? 'bg-[#EFFBF9]' : ''
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.3 : 1.8} />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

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
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1B0408]/95 backdrop-blur-lg border-t border-[#DFB977]/28 shadow-[0_-8px_24px_rgba(0,0,0,0.45)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
        {ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium tracking-wide transition-colors focus:outline-none focus-visible:bg-[#3D0A12] ${
                isActive ? 'text-[#EBD09B]' : 'text-[#F4E9D8]/68 hover:text-[#EBD09B]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex items-center justify-center w-10 h-6 rounded-full transition-colors ${
                    isActive ? 'bg-[#DFB977]/20' : ''
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.2 : 1.7} />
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

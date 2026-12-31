import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { hasWhatsAppConfigured } from '../config/studioConfig';
import { buildQuickWhatsAppUrl } from '../lib/whatsapp';

export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleWhatsApp = () => {
    const url = buildQuickWhatsAppUrl();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      navigate('/contact#consultation-form');
    }
  };

  return (
    <div className="fixed right-4 sm:right-6 bottom-[5.25rem] lg:bottom-6 z-30 flex flex-col items-center gap-2.5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full bg-[#2E080F]/95 border border-[#DFB977]/45 text-[#EBD09B] flex items-center justify-center shadow-lg hover:bg-[#3D0A12] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleWhatsApp}
        title={
          hasWhatsAppConfigured()
            ? 'Chat on WhatsApp'
            : 'Prepare a consultation inquiry (official WhatsApp number pending configuration)'
        }
        aria-label={
          hasWhatsAppConfigured()
            ? 'Open WhatsApp shortcut'
            : 'Open inquiry form to prepare WhatsApp message'
        }
        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#28a75a] to-[#17783d] border border-[#EBD09B]/55 text-white flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
};

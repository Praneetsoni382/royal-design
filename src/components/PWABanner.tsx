import React from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface PWABannerProps {
  isOnline: boolean;
  canInstall: boolean;
  showIOSGuide: boolean;
  onDismissIOSGuide: () => void;
  onInstall: () => void;
  bannerDismissed: boolean;
  onDismissBanner: () => void;
}

export const PWABanner: React.FC<PWABannerProps> = ({
  isOnline,
  canInstall,
  showIOSGuide,
  onDismissIOSGuide,
  onInstall,
  bannerDismissed,
  onDismissBanner,
}) => {
  return (
    <>
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -48, opacity: 0 }}
            role="status"
            className="bg-[#0F2730] text-white px-4 py-2.5 text-[15px] flex items-center justify-center gap-2 z-50"
          >
            <WifiOff className="w-4 h-4 text-[#77D5CA] shrink-0" />
            <span>You are offline. Cached pages remain browsable; network features pause until reconnected.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {canInstall && !bannerDismissed && (
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            aria-label="Install Royal House Design App"
            className="fixed left-3 right-3 sm:left-auto sm:right-6 sm:max-w-sm bottom-[4.9rem] lg:bottom-20 z-30 rounded-2xl bg-white border border-[#E5ECEF] p-4 shadow-[0_14px_38px_rgba(38,55,70,0.16)]"
          >
            <div className="flex items-start gap-3">
              <img
                src="/pwa-192x192.png"
                alt="Royal House Design icon"
                className="w-12 h-12 rounded-xl shrink-0 shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-[17px] text-[#263746] leading-tight">
                  Install Royal House Design
                </p>
                <p className="text-[15px] text-[#657582] mt-1 leading-snug">
                  Add to your home screen for fast showroom &amp; offline access.
                </p>
                <div className="flex items-center gap-2.5 mt-3">
                  <button
                    type="button"
                    onClick={onInstall}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[15px] font-semibold btn-teal cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Install App</span>
                  </button>
                  <button
                    type="button"
                    onClick={onDismissBanner}
                    className="text-[15px] font-medium text-[#657582] hover:text-[#263746] px-2 py-1 cursor-pointer"
                  >
                    Not now
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissBanner}
                aria-label="Dismiss install banner"
                className="text-[#8796A2] hover:text-[#263746] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F2730]/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={onDismissIOSGuide}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-install-title"
              className="w-full max-w-md rounded-2xl bg-white border border-[#E5ECEF] p-6 text-[#263746] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 id="ios-install-title" className="type-subheading font-bold text-[#263746]">
                  Add to Home Screen
                </h2>
                <button
                  type="button"
                  onClick={onDismissIOSGuide}
                  aria-label="Close instructions"
                  className="p-1.5 rounded-full hover:bg-[#EFFBF9] text-[#657582] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[16.5px] text-[#657582] leading-relaxed mb-4">
                To install Royal House Design on iPhone or iPad Safari:
              </p>
              <ol className="space-y-3 text-[16px] text-[#263746] list-decimal list-inside">
                <li className="flex items-center gap-2">
                  <span>Tap the <strong>Share</strong> icon</span>
                  <Share className="w-4.5 h-4.5 text-[#079B91]" />
                  <span>in Safari&apos;s toolbar.</span>
                </li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                <li>Confirm by tapping <strong>Add</strong>.</li>
              </ol>
              <button
                type="button"
                onClick={onDismissIOSGuide}
                className="mt-6 w-full py-3 rounded-lg text-[16.5px] font-semibold btn-teal cursor-pointer"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

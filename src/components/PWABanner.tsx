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
      {/* Offline status indicator */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -48, opacity: 0 }}
            role="status"
            className="bg-[#591620] border-b border-[#DFB977]/45 text-[#F4E9D8] px-4 py-2 text-xs sm:text-sm flex items-center justify-center gap-2 z-50"
          >
            <WifiOff className="w-4 h-4 text-[#EBD09B] shrink-0" />
            <span>You are offline. Cached pages remain browsable; network features pause until reconnected.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Install prompt banner */}
      <AnimatePresence>
        {canInstall && !bannerDismissed && (
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            aria-label="Install Royal House Design App"
            className="fixed left-3 right-3 sm:left-auto sm:right-6 sm:max-w-sm bottom-[4.9rem] lg:bottom-20 z-30 rounded-2xl bg-[#24050B]/95 backdrop-blur-md border border-[#DFB977]/45 p-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-start gap-3">
              <img
                src="/favicon.svg"
                alt=""
                className="w-11 h-11 rounded-xl border border-[#DFB977]/40 shrink-0 p-1.5 bg-[#1B0408]"
              />
              <div className="flex-1 min-w-0">
                <p className="font-display text-base text-[#EBD09B] leading-tight">
                  Install Royal House Design
                </p>
                <p className="text-[11.5px] text-[#F4E9D8]/75 mt-0.5 leading-snug">
                  Add to your home screen for quick full-screen showroom &amp; offline access.
                </p>
                <div className="flex items-center gap-2 mt-2.5">
                  <button
                    type="button"
                    onClick={onInstall}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold gold-pill-btn cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Install App</span>
                  </button>
                  <button
                    type="button"
                    onClick={onDismissBanner}
                    className="text-xs text-[#F4E9D8]/60 hover:text-[#EBD09B] px-2 py-1 cursor-pointer"
                  >
                    Not now
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissBanner}
                aria-label="Dismiss install banner"
                className="text-[#F4E9D8]/55 hover:text-[#EBD09B] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* iOS Safari Add to Home Screen Modal */}
      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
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
              className="w-full max-w-md rounded-2xl bg-[#26060C] border border-[#DFB977]/40 p-6 text-[#F4E9D8] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 id="ios-install-title" className="font-display text-2xl text-[#EBD09B]">
                  Add to Home Screen
                </h2>
                <button
                  type="button"
                  onClick={onDismissIOSGuide}
                  aria-label="Close instructions"
                  className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[#F4E9D8]/80 leading-relaxed mb-4">
                To install Royal House Design on iPhone or iPad Safari:
              </p>
              <ol className="space-y-3 text-sm text-[#F4E9D8]/90 list-decimal list-inside">
                <li className="flex items-center gap-2">
                  <span>Tap the <strong>Share</strong> icon</span>
                  <Share className="w-4 h-4 text-[#DFB977]" />
                  <span>in Safari&apos;s toolbar.</span>
                </li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                <li>Confirm by tapping <strong>Add</strong>.</li>
              </ol>
              <button
                type="button"
                onClick={onDismissIOSGuide}
                className="mt-6 w-full py-2.5 rounded-full text-sm font-semibold gold-pill-btn cursor-pointer"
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

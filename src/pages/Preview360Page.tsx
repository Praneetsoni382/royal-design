import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Info } from 'lucide-react';
import { PANORAMA_360_SLOTS } from '../config/assetsConfig';
import { Panorama360Viewer } from '../components/Panorama360Viewer';
import { usePageMeta } from '../hooks/usePageMeta';

export const Preview360Page: React.FC = () => {
  usePageMeta(
    '360° Floor Preview',
    'Interactive drag-to-rotate 360° architectural floor preview experience ready for equirectangular panoramic renders.'
  );

  return (
    <div className="bg-[#FFFFFF] text-[#657582] min-h-[82vh]">
      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#FFFFFF] to-[#FFFFFF] border-b border-[#079B91]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#079B91] mb-2">
            Immersive Spatial Shell
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#EFFBF9]">
            360° Floor <span className="teal-gradient-text">Preview</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#657582]/78 max-w-2xl leading-relaxed">
            Drag to inspect all directions across the room shell, tap hotspot pins to move between zones, or click &ldquo;Test Local 360° Image&rdquo; to preview your own 2:1 equirectangular render immediately in-browser.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        <Panorama360Viewer rooms={PANORAMA_360_SLOTS} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl arch-card p-6 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#079B91] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#657582]/80 leading-relaxed">
              <h2 className="font-display text-2xl text-[#079B91] mb-1">Honest Shell State</h2>
              <p>
                No fake 360° stock photos are loaded here. Until you add real equirectangular renders, the viewer renders an architectural orientation compass dome (North / East / South / West axes) so every interaction works cleanly and transparently.
              </p>
            </div>
          </div>

          <div className="rounded-2xl arch-card p-6 flex items-start gap-3.5">
            <Code2 className="w-5 h-5 text-[#079B91] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#657582]/80 leading-relaxed">
              <h2 className="font-display text-2xl text-[#079B91] mb-1">How to Populate Rooms</h2>
              <p>
                Export 2:1 equirectangular JPG/WEBP panoramas to <code className="text-[#079B91]">public/360/</code> and set each room&apos;s <code className="text-[#079B91]">imageUrl</code> inside <code className="text-[#079B91]">PANORAMA_360_SLOTS</code> in <code className="text-[#079B91]">src/config/assetsConfig.ts</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Link to="/floor-plans" className="text-sm text-[#079B91] underline underline-offset-4">
            ← Back to Floor Plan Explorer
          </Link>
          <Link
            to="/contact?service=3D%20Floor%20Planning"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold btn-teal"
          >
            <span>Request 3D Visualization</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

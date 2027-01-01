import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Moon, Sun, Sunrise, ZoomIn, ZoomOut } from 'lucide-react';
import { ELEVATION_CATEGORIES, ElevationStyleKey } from '../config/assetsConfig';
import { ArchitecturalMotif } from '../components/ArchitecturalMotif';
import { usePageMeta } from '../hooks/usePageMeta';

export const ElevationsPage: React.FC = () => {
  usePageMeta(
    'Elevation Explorer',
    'Explore Modern, Ultra Modern, Classic, Traditional, and Kerala Pattern facade elevation styles and request your custom elevation design.'
  );

  const [selectedStyle, setSelectedStyle] = useState<ElevationStyleKey>('Modern');
  const [mood, setMood] = useState<'day' | 'dusk' | 'night'>('dusk');
  const [zoom, setZoom] = useState(1);

  const active =
    ELEVATION_CATEGORIES.find((e) => e.style === selectedStyle) || ELEVATION_CATEGORIES[0];

  return (
    <div className="bg-[#FFFFFF] text-[#657582] min-h-[82vh]">
      <section className="py-12 sm:py-18 bg-gradient-to-b from-[#FFFFFF] to-[#FFFFFF] border-b border-[#079B91]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#079B91] mb-2">
            Dedicated Facade Study
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#EFFBF9]">
            Elevation <span className="teal-gradient-text">Explorer</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#657582]/78 max-w-2xl leading-relaxed">
            Compare architectural character across five distinct elevation styles. Real rendered facade photography can be populated directly in{' '}
            <code className="text-[#079B91]">src/config/assetsConfig.ts</code>.
          </p>

          {/* Style Switcher Pills */}
          <div className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {ELEVATION_CATEGORIES.map((item) => {
              const isSelected = item.style === selectedStyle;
              return (
                <button
                  key={item.style}
                  type="button"
                  onClick={() => {
                    setSelectedStyle(item.style);
                    setZoom(1);
                  }}
                  aria-pressed={isSelected}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer border ${
                    isSelected
                      ? 'btn-teal border-transparent font-semibold'
                      : 'border-[#079B91]/35 text-[#657582]/82 hover:border-[#079B91]'
                  }`}
                >
                  {item.style}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Conceptual Facade Canvas */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden arch-card">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-[#190408] border-b border-[#079B91]/20">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#2A080E] p-1 border border-[#079B91]/25">
                {[
                  { key: 'day' as const, label: 'Day', icon: Sun },
                  { key: 'dusk' as const, label: 'Dusk', icon: Sunrise },
                  { key: 'night' as const, label: 'Night', icon: Moon },
                ].map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMood(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      mood === key ? 'bg-[#079B91] text-[#FFFFFF]' : 'text-[#657582]/75 hover:text-[#079B91]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out facade study"
                  className="p-2 rounded-full border border-[#079B91]/30 text-[#079B91] hover:bg-[#079B91]/12 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#657582]/80 w-10 text-center tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in facade study"
                  className="p-2 rounded-full border border-[#079B91]/30 text-[#079B91] hover:bg-[#079B91]/12 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden">
              <div
                className="w-full h-full transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              >
                {active.imageUrl ? (
                  <img
                    src={active.imageUrl}
                    alt={`${active.style} elevation study`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ArchitecturalMotif variant={active.motifKey} lightingMood={mood} />
                )}
              </div>
              <span className="absolute bottom-3 left-3 right-3 text-center text-[11px] bg-[#FFFFFF]/82 border border-[#079B91]/30 text-[#079B91] px-3 py-1.5 rounded-full backdrop-blur-sm">
                Conceptual {active.style} Facade Line Study ({mood} mood) — Placeholder slot until rendered image is added
              </span>
            </div>
          </div>

          {/* Architectural Details & CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl arch-card p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#079B91]">
                  Architectural Character
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#EFFBF9] mt-1">
                  {active.style} Elevation
                </h2>
                <p className="font-display italic text-lg text-[#079B91] mt-1">{active.tagline}</p>
                <p className="text-sm text-[#657582]/80 mt-3 leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#079B91] mb-2.5">
                  Defining Facade Elements
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#657582]/82">
                  {active.keyElements.map((el) => (
                    <li key={el} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#079B91] mt-1.5 shrink-0" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#079B91] mb-2.5">
                  Material Mood Direction
                </h3>
                <div className="flex flex-wrap gap-2">
                  {active.materialDirection.map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1 rounded-full text-xs bg-[#FFFFFF] border border-[#079B91]/28 text-[#079B91]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent('Elevation Design')}&style=${encodeURIComponent(active.style)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold btn-teal"
                >
                  <span>Design My Elevation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

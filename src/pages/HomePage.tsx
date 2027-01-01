import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { House360 } from '../components/House360';
import { ConsultationForm } from '../components/ConsultationForm';
import { DOMAINS, Showroom, img } from '../components/Showroom';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { startBackgroundPreload } from '../lib/imagePreloader';

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const SPACES = [
  ['Farm house', 18, 'Pitched roofs, open lawns and wide verandahs.'],
  ['Apartment', 9, 'Stacked floors with balconies and stilt parking.'],
  ['Commercial', 12, 'Hotel, restaurant and showroom frontages.'],
  ['Residential', 'hd-64', 'Family homes shaped to the plot.'],
  ['Landscape', 60, 'Garden layouts with paths and planting.'],
] as const;

const PILLARS = [
  'Modern, Ultra Modern, Classic & Kerala Pattern Styles',
  'Functional 2D & 3D Floor Planning Tailored to Plot Size',
  'Coordinated Elevation & Interior Design Aesthetics',
  'Interactive 360° Spatial Walkthrough Previews',
];

export function HomePage() {
  usePageMeta(
    'Architectural & Interior Design Studio',
    'Floor plans, elevations, catalog, 360° views and design consultation from Royal House Design.'
  );
  const [domain, setDomain] = useState('elevation');
  const show = (d: string) => {
    setDomain(d);
    go('showroom');
  };

  useEffect(() => {
    startBackgroundPreload();
  }, []);

  return (
    <div className="bg-white text-[#263746]">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] sm:min-h-[84vh] flex flex-col justify-center overflow-hidden bg-[#0F2730]">
        <img
          src={img('hd-150')}
          alt="Modern house elevation at dusk"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="hero-bg-motion absolute inset-0 w-full h-full object-cover"
        />
        {/* Ambient breathing aqua warmth over facade */}
        <div className="hero-ambient-aqua" aria-hidden="true" />
        {/* Continuous flashy left-to-right shining light sweeps */}
        <div className="hero-shine-layer" aria-hidden="true">
          <div className="hero-shine-beam" />
          <div className="hero-shine-glint" />
        </div>
        {/* Deep slate-teal gradient scrim for crisp white text contrast while keeping house bright */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1C23]/88 via-[#0F2730]/54 to-[#0F2730]/16 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1C23]/74 via-transparent to-[#0B1C23]/18 pointer-events-none"
          aria-hidden="true"
        />
        {/* Flowing aqua-white horizon rail at bottom of hero */}
        <div className="absolute inset-x-0 bottom-0 nav-aqua-rail pointer-events-none" aria-hidden="true" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-24 sm:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="hero-kicker-flash inline-block text-xs sm:text-[13.5px] font-bold uppercase tracking-[0.24em] mb-4">
              Royal House Design Studio
            </p>
            <h1 className="hero-headline-flash font-display text-4xl sm:text-6xl lg:text-[72px] font-extrabold leading-[1.04] tracking-[-0.03em] text-balance">
              Your dream home, our masterpiece
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/92 max-w-xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
              Architecture, elevations and floor planning, designed around your plot and the way you live.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => go('showroom')}
                className="btn-teal-flash btn-shine group inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-sm sm:text-[15.5px] font-bold cursor-pointer"
              >
                <span>Explore our work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
              <Link
                to="/contact"
                className="btn-white-flash btn-shine group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm sm:text-[15.5px] font-bold"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overlapping Clean White Quick-Access Card (Floor plans, Elevations, Catalog) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 pb-10">
        <div className="bg-white rounded-2xl border border-[#E5ECEF] shadow-[0_24px_56px_rgba(15,39,48,0.14)] overflow-hidden">
          <div className="card-top-aqua-rail" aria-hidden="true" />
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5ECEF]">
            {DOMAINS.map((x) => (
              <div
                key={x.key}
                className="group flex items-center justify-between gap-4 p-6 transition-all duration-300 hover:bg-[#EFFBF9]/80"
              >
                <button
                  type="button"
                  onClick={() => show(x.key)}
                  className="text-left flex-1 min-w-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#079B91] rounded"
                >
                  <span className="block w-8 h-1 rounded-full bg-[#079B91] mb-3 transition-all duration-300 group-hover:w-14" />
                  <span className="font-display font-bold text-xl text-[#263746] group-hover:text-[#079B91] transition-colors block">
                    {x.title}
                  </span>
                  <span className="text-sm text-[#657582] block mt-1 leading-snug">
                    {x.text}
                  </span>
                </button>
                <Link
                  to={x.to}
                  aria-label={`View ${x.title}`}
                  className="btn-shine group/btn shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#079B91] px-4 py-2.5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(7,155,145,0.28)] hover:bg-[#087F86] transition-all duration-300 whitespace-nowrap"
                >
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Editorial Section — Very Light Aqua (#EFFBF9) matching Reference Image 1 */}
      <section className="aqua-section py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-[#E5ECEF]">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#079B91] leading-[1.15]">
              Designing homes with character, comfort and lasting beauty
            </h2>
            <p className="mt-4 text-[15px] text-[#657582] leading-relaxed">
              From smart space-planned floor layouts to contemporary front elevations and refined interiors, Royal House Design delivers cohesive architectural solutions tailored to your lifestyle, plot orientation, and climate.
            </p>
            <ul className="mt-6 space-y-3">
              {PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#263746]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#079B91]/12 text-[#079B91] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="btn-teal inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="btn-outline-teal inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <span>About Studio</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {DOMAINS.map((x, idx) => (
                <div
                  key={x.key}
                  className={`group relative rounded-2xl overflow-hidden bg-white border border-[#E5ECEF] shadow-[0_10px_28px_rgba(38,55,70,0.08)] ${
                    idx === 0 ? 'sm:row-span-2 h-80 sm:h-full min-h-[260px]' : 'h-64'
                  }`}
                >
                  <img
                    src={img(x.cover)}
                    alt={x.title}
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => show(x.key)}
                    aria-label={`Browse ${x.title} below`}
                    className="absolute inset-0 w-full h-full cursor-pointer"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 pt-20 bg-gradient-to-t from-[#0F2730]/92 via-[#0F2730]/55 to-transparent flex items-end justify-between gap-3 pointer-events-none">
                    <div>
                      <span className="font-display font-bold text-2xl text-white block">
                        {x.title}
                      </span>
                      <span className="text-xs text-white/80 block mt-0.5">{x.text}</span>
                    </div>
                    <Link
                      to={x.to}
                      aria-label={`View ${x.title}`}
                      className="pointer-events-auto shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#079B91] hover:bg-[#087F86] px-3 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shadow-md"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Spaces Section — Pure White */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#079B91] mb-2">
                Architectural Typologies
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263746]">
                Spaces with a distinct sense of place
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#079B91] hover:text-[#087F86] transition-colors"
            >
              <span>View full portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="flex gap-5 overflow-x-auto snap-x pb-4 no-scrollbar">
            {SPACES.map(([t, n, text]) => (
              <article
                key={t}
                className="arch-card group snap-start shrink-0 w-72 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="overflow-hidden aspect-[4/5] bg-[#EFFBF9]">
                  <img
                    src={img(n)}
                    alt={t}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-display font-bold text-xl text-[#263746] group-hover:text-[#079B91] transition-colors">
                    {t}
                  </h3>
                  <p className="text-sm text-[#657582] mt-1.5 leading-relaxed">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Portfolio Showroom */}
      <Showroom domain={domain} onDomain={setDomain} showDirectLinks />

      {/* 360° Interactive Tour */}
      <section className="bg-white py-6">
        <House360 />
      </section>

      {/* Consultation Form Band */}
      <section id="consult" className="aqua-section border-t border-[#E5ECEF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#079B91] mb-2">
              Start Your Project
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#263746]">
              Get in touch with us
            </h2>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </div>
  );
}

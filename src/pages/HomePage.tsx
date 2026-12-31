import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { House360 } from '../components/House360';
import { ConsultationForm } from '../components/ConsultationForm';
import { DOMAINS, Showroom, img } from '../components/Showroom';
import { usePageMeta } from '../hooks/usePageMeta';
import { startBackgroundPreload } from '../lib/imagePreloader';

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const pill = 'gold-pill-btn rounded-full px-6 py-3 font-semibold';
const SPACES = [
  ['Farm house', 18, 'Pitched roofs, open lawns and wide verandahs.'],
  ['Apartment', 9, 'Stacked floors with balconies and stilt parking.'],
  ['Commercial', 12, 'Hotel, restaurant and showroom frontages.'],
  ['Residential', 'hd-64', 'Family homes shaped to the plot.'],
  ['Landscape', 60, 'Garden layouts with paths and planting.'],
] as const;

export function HomePage() {
  usePageMeta('Architectural & Interior Design Studio', 'Floor plans, elevations, catalog, 360° views and design consultation from Royal House Design.');
  const [domain, setDomain] = useState('elevation');
  const show = (d: string) => { setDomain(d); go('showroom'); };
  useEffect(() => {
    startBackgroundPreload();
  }, []);
  return (
    <>
      <section className="relative min-h-[90vh] flex flex-col justify-end overflow-hidden bg-[#1B0408]">
        <img
          src={img('hd-150')}
          alt="Modern house elevation at dusk"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="hero-bg-motion absolute inset-0 w-full h-full object-cover"
        />
        {/* Ambient golden warmth pulsing across the facade */}
        <div className="hero-ambient-warmth" aria-hidden="true" />
        {/* Continuous flashy left-to-right shining light sweeps */}
        <div className="hero-shine-layer" aria-hidden="true">
          <div className="hero-shine-beam" />
          <div className="hero-shine-glint" />
        </div>
        {/* Scrim for crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B0408] via-[#1B0408]/55 to-[#1B0408]/18 pointer-events-none" />
        {/* Subtle bottom shimmering gold divider */}
        <div className="absolute inset-x-0 bottom-0 nav-gold-rail pointer-events-none" aria-hidden="true" />

        <div className="relative w-full max-w-7xl mx-auto px-4 pt-32 pb-10">
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.05] max-w-3xl text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Your dream home, our masterpiece
          </h1>
          <p className="mt-4 max-w-xl text-[#F4E9D8]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            Architecture, elevations and floor planning, designed around your plot and the way you live.
          </p>
          <button
            className={`${pill} cta-shine group mt-6 inline-flex items-center gap-2 cursor-pointer`}
            onClick={() => go('showroom')}
          >
            <span>Explore our work</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <div className="grid gap-5 sm:grid-cols-3 mt-14">
            {DOMAINS.map((x) => (
              <div
                key={x.key}
                className="hero-card-border-shine group/card flex items-center justify-between gap-4 pt-4 pb-2 px-3 -mx-3 rounded-b-xl transition-all duration-300 hover:bg-[#DFB977]/[0.08]"
              >
                <button
                  type="button"
                  onClick={() => show(x.key)}
                  className="text-left flex-1 min-w-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB977] rounded"
                >
                  <span className="font-display text-2xl block text-[#FBF6EE] group-hover/card:text-[#F5E2BC] transition-colors">
                    {x.title}
                  </span>
                  <span className="text-sm text-[#F4E9D8]/80 block mt-0.5">
                    {x.text}
                  </span>
                </button>
                <Link
                  to={x.to}
                  aria-label={`View ${x.title}`}
                  className="group/btn shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#DFB977]/55 bg-[#1B0408]/55 backdrop-blur-sm px-3.5 py-2 text-xs font-semibold tracking-wide text-[#F5E2BC] hover:bg-[#DFB977] hover:text-[#210509] hover:border-[#DFB977] transition-all duration-300 shadow-[0_6px_18px_rgba(0,0,0,0.3)] whitespace-nowrap"
                >
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF6EE] text-[#2A070D] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl max-w-2xl mb-10">Designing homes with character, comfort and lasting beauty</h2>
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
            {DOMAINS.map((x) => (
              <div
                key={x.key}
                className="group relative h-96 rounded-3xl overflow-hidden text-left text-[#FBF6EE]"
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
                <div className="absolute inset-x-0 bottom-0 p-5 pt-20 bg-gradient-to-t from-[#1B0408] via-[#1B0408]/65 to-transparent flex items-end justify-between gap-3 pointer-events-none">
                  <div>
                    <span className="font-display text-3xl block">{x.title}</span>
                    <span className="text-xs text-[#F4E9D8]/80">{x.text}</span>
                  </div>
                  <Link
                    to={x.to}
                    aria-label={`View ${x.title}`}
                    className="pointer-events-auto shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#DFB977]/65 bg-[#1B0408]/75 backdrop-blur-sm px-3.5 py-2 text-xs font-semibold text-[#F5E2BC] hover:bg-[#DFB977] hover:text-[#210509] hover:border-[#DFB977] transition-all duration-300 whitespace-nowrap"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EAD9BE] text-[#2A070D] py-16 px-4">
        <h2 className="font-display text-4xl sm:text-5xl max-w-7xl mx-auto mb-8">Spaces with a distinct sense of place</h2>
        <div className="max-w-7xl mx-auto flex gap-5 overflow-x-auto snap-x pb-4">
          {SPACES.map(([t, n, text]) => (
            <article key={t} className="snap-start shrink-0 w-72">
              <img
                src={img(n)}
                alt={t}
                loading="eager"
                decoding="async"
                className="w-full h-80 object-cover rounded-2xl bg-[#2E080F]/15"
              />
              <h3 className="font-display text-2xl mt-3">{t}</h3>
              <p className="text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <Showroom domain={domain} onDomain={setDomain} showDirectLinks />
      <House360 />
      <section id="consult" className="max-w-4xl mx-auto px-4 pb-20">
        <h2 className="font-display text-4xl sm:text-5xl mb-6">Get in touch with us</h2>
        <ConsultationForm />
      </section>
    </>
  );
}

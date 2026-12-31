import { useState } from 'react';
import { House360 } from '../components/House360';
import { ConsultationForm } from '../components/ConsultationForm';
import { DOMAINS, Showroom, img } from '../components/Showroom';
import { usePageMeta } from '../hooks/usePageMeta';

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
  return (
    <>
      <section className="relative min-h-[90vh] flex flex-col justify-end overflow-hidden">
        <img src={img('hd-150')} alt="Modern house elevation at dusk" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B0408] via-[#1B0408]/55 to-[#1B0408]/15" />
        <div className="relative w-full max-w-7xl mx-auto px-4 pt-32 pb-8">
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.05] max-w-3xl">Your dream home, our masterpiece</h1>
          <p className="mt-4 max-w-xl text-[#F4E9D8]/90">Architecture, elevations and floor planning, designed around your plot and the way you live.</p>
          <button className={`${pill} mt-6`} onClick={() => go('showroom')}>Explore our work</button>
          <div className="grid gap-4 sm:grid-cols-3 mt-14">
            {DOMAINS.map((x) => (
              <button key={x.key} onClick={() => show(x.key)} className="text-left border-t border-[#DFB977]/60 pt-4">
                <span className="font-display text-2xl block">{x.title}</span>
                <span className="text-sm text-[#F4E9D8]/80">{x.text}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF6EE] text-[#2A070D] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl max-w-2xl mb-10">Designing homes with character, comfort and lasting beauty</h2>
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
            {DOMAINS.map((x) => (
              <button key={x.key} onClick={() => show(x.key)} className="relative h-96 rounded-3xl overflow-hidden text-left text-[#FBF6EE]">
                <img src={img(x.cover)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 p-5 pt-20 bg-gradient-to-t from-[#1B0408] font-display text-3xl">{x.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EAD9BE] text-[#2A070D] py-16 px-4">
        <h2 className="font-display text-4xl sm:text-5xl max-w-7xl mx-auto mb-8">Spaces with a distinct sense of place</h2>
        <div className="max-w-7xl mx-auto flex gap-5 overflow-x-auto snap-x pb-4">
          {SPACES.map(([t, n, text]) => (
            <article key={t} className="snap-start shrink-0 w-72">
              <img src={img(n)} alt={t} loading="lazy" className="w-full h-80 object-cover rounded-2xl" />
              <h3 className="font-display text-2xl mt-3">{t}</h3>
              <p className="text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <Showroom domain={domain} onDomain={setDomain} />
      <House360 />
      <section id="consult" className="max-w-4xl mx-auto px-4 pb-20">
        <h2 className="font-display text-4xl sm:text-5xl mb-6">Get in touch with us</h2>
        <ConsultationForm />
      </section>
    </>
  );
}

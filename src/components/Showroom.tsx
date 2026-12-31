import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO } from '../config/portfolio';
import { preloadBatch, preloadImage } from '../lib/imagePreloader';

export const img = (n: number | string) => `/portfolio/${n}.jpg`;
export const DOMAINS = [
  { key: 'floor', title: 'Floor plans', text: '3D layouts and plans by plot area', cover: 3, to: '/floor-plans' },
  { key: 'elevation', title: 'Elevations', text: 'Modern, classic, Kerala and more', cover: 'hd-160', to: '/elevations' },
  { key: 'catalog', title: 'Catalog', text: 'Farm houses, apartments, commercial', cover: 'hd-13', to: '/projects' },
];

export function Showroom({
  domain = 'elevation',
  onDomain,
  showDirectLinks = false,
}: {
  domain?: string;
  onDomain?: (d: string) => void;
  showDirectLinks?: boolean;
}) {
  const [own, setOwn] = useState(domain);
  const d = onDomain ? domain : own;
  const [cat, setCat] = useState('');
  const [limit, setLimit] = useState(9);
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const names = Object.keys(PORTFOLIO[d]);
  const c = names.includes(cat) ? cat : names[0];
  const list = PORTFOLIO[d][c];
  useEffect(() => { setOwn(domain); }, [domain]);
  useEffect(() => { setLimit(9); setOpen(null); }, [d, c]);
  useEffect(() => { if (open === null) dlg.current?.close(); else if (!dlg.current?.open) dlg.current?.showModal(); }, [open]);
  // Preload visible batch + next "Show more" page so clicking feels instantaneous
  useEffect(() => {
    const nextUrls = list.slice(0, limit + 12).map((n) => img(n));
    void preloadBatch(nextUrls, 4);
  }, [list, limit]);
  // Preload previous/next images when viewing in lightbox
  useEffect(() => {
    if (open === null || list.length === 0) return;
    const prev = list[(open - 1 + list.length) % list.length];
    const next = list[(open + 1) % list.length];
    const next2 = list[(open + 2) % list.length];
    [prev, next, next2].forEach((n) => {
      if (n !== undefined) void preloadImage(img(n)).catch(() => {});
    });
  }, [open, list]);
  const move = (s: number) => setOpen((i) => ((i ?? 0) + s + list.length) % list.length);
  const tab = (on: boolean) => `rounded-full px-4 py-2 text-sm border transition-colors ${on ? 'bg-[#2E080F] text-[#FBF6EE] border-[#2E080F]' : 'border-[#2E080F]/25 hover:border-[#2E080F]/60'}`;

  return (
    <section id="showroom" className="bg-[#FBF6EE] text-[#2A070D] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-4xl sm:text-5xl">Explore our work</h2>
          {showDirectLinks && (
            <div className="flex flex-wrap items-center gap-2">
              {DOMAINS.map((x) => (
                <Link
                  key={`view-${x.key}`}
                  to={x.to}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#2E080F]/25 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-[#2E080F] hover:bg-[#2E080F] hover:text-[#FBF6EE] hover:border-[#2E080F] transition-colors whitespace-nowrap"
                >
                  <span>View {x.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          {DOMAINS.map((x) => (
            <div
              key={x.key}
              className={`inline-flex items-center rounded-full border transition-colors ${
                x.key === d
                  ? 'bg-[#2E080F] text-[#FBF6EE] border-[#2E080F]'
                  : 'border-[#2E080F]/25 bg-transparent hover:border-[#2E080F]/55'
              }`}
            >
              <button
                aria-pressed={x.key === d}
                className="px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                onClick={() => (onDomain ?? setOwn)(x.key)}
              >
                {x.title}
              </button>
              <Link
                to={x.to}
                aria-label={`Open ${x.title} page`}
                title={`View ${x.title}`}
                className={`group pr-3 pl-2 py-2 border-l transition-colors ${
                  x.key === d
                    ? 'border-[#FBF6EE]/25 text-[#EBD09B] hover:text-white'
                    : 'border-[#2E080F]/15 text-[#2E080F]/70 hover:text-[#2E080F]'
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {names.map((n) => (
            <button key={n} aria-pressed={n === c} className={tab(n === c)} onClick={() => setCat(n)}>{n} ({PORTFOLIO[d][n].length})</button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, limit).map((n, i) => (
            <button key={n} className="rounded-2xl overflow-hidden bg-[#EAD9BE]/55" onClick={() => setOpen(i)}>
              <img
                src={img(n)}
                alt={`${c} design ${i + 1}`}
                loading="eager"
                decoding="async"
                className={`w-full aspect-[4/3] ${d === 'floor' ? 'object-contain bg-white' : 'object-cover'}`}
              />
            </button>
          ))}
        </div>
        {limit < list.length && <button className={`${tab(true)} mt-8`} onClick={() => setLimit(limit + 12)}>Show more</button>}
      </div>
      <dialog ref={dlg} onClose={() => setOpen(null)} className="m-auto max-w-[96vw] rounded-2xl p-2 bg-[#1B0408] text-[#FBF6EE] backdrop:bg-black/85">
        {open !== null && <img src={img(list[open] ?? list[0])} alt={c} decoding="sync" className="max-h-[78vh] max-w-[92vw] mx-auto" />}
        <div className="flex justify-center gap-6 py-2">
          <button onClick={() => move(-1)}>Previous</button><button onClick={() => setOpen(null)}>Close</button><button onClick={() => move(1)}>Next</button>
        </div>
      </dialog>
    </section>
  );
}

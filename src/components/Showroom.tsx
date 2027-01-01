import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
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
  useEffect(() => {
    if (open === null) dlg.current?.close();
    else if (!dlg.current?.open) dlg.current?.showModal();
  }, [open]);
  useEffect(() => {
    const nextUrls = list.slice(0, limit + 12).map((n) => img(n));
    void preloadBatch(nextUrls, 4);
  }, [list, limit]);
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
  const tab = (on: boolean) =>
    `rounded-lg px-4 py-2.5 text-[15.5px] sm:text-[16px] font-semibold border transition-all duration-200 cursor-pointer ${
      on
        ? 'bg-[#079B91] text-white border-[#079B91] shadow-[0_6px_16px_rgba(7,155,145,0.24)]'
        : 'bg-white text-[#263746] border-[#E5ECEF] hover:border-[#079B91]/50 hover:text-[#079B91]'
    }`;

  return (
    <section
      id="showroom"
      className="bg-[#EFFBF9] text-[#263746] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-[#E5ECEF]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="type-eyebrow uppercase text-[#079B91] mb-2">
              Project Gallery
            </p>
            <h2 className="type-section font-bold text-[#263746]">
              Explore our work
            </h2>
          </div>

          {showDirectLinks && (
            <div className="flex flex-wrap items-center gap-2.5">
              {DOMAINS.map((x) => (
                <Link
                  key={`view-${x.key}`}
                  to={x.to}
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-[#079B91]/25 bg-white px-4 py-2.5 text-[15px] font-semibold text-[#079B91] hover:bg-[#079B91] hover:text-white hover:border-[#079B91] transition-colors whitespace-nowrap shadow-sm"
                >
                  <span>View {x.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Domain Selector Row with Direct View Arrows */}
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          {DOMAINS.map((x) => (
            <div
              key={x.key}
              className={`inline-flex items-center rounded-xl border transition-all duration-200 shadow-sm ${
                x.key === d
                  ? 'bg-[#079B91] text-white border-[#079B91] shadow-[0_8px_20px_rgba(7,155,145,0.24)]'
                  : 'bg-white text-[#263746] border-[#E5ECEF] hover:border-[#079B91]/45'
              }`}
            >
              <button
                aria-pressed={x.key === d}
                className="px-4.5 py-2.5 text-[16px] sm:text-[17px] font-semibold whitespace-nowrap cursor-pointer"
                onClick={() => (onDomain ?? setOwn)(x.key)}
              >
                {x.title}
              </button>
              <Link
                to={x.to}
                aria-label={`Open ${x.title} page`}
                title={`View ${x.title}`}
                className={`group pr-3.5 pl-2.5 py-2.5 border-l transition-colors ${
                  x.key === d
                    ? 'border-white/25 text-white/90 hover:text-white'
                    : 'border-[#E5ECEF] text-[#079B91] hover:text-[#087F86]'
                }`}
              >
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {names.map((n) => (
            <button key={n} aria-pressed={n === c} className={tab(n === c)} onClick={() => setCat(n)}>
              {n} <span className="opacity-75 font-medium tabular-nums">({PORTFOLIO[d][n].length})</span>
            </button>
          ))}
        </div>

        {/* Clean Architectural Image Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, limit).map((n, i) => (
            <button
              key={n}
              onClick={() => setOpen(i)}
              className="arch-card group rounded-2xl overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#079B91]"
            >
              <div className="overflow-hidden aspect-[4/3] bg-white">
                <img
                  src={img(n)}
                  alt={`${c} design ${i + 1}`}
                  loading="eager"
                  decoding="async"
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                    d === 'floor' ? 'object-contain p-2 bg-white' : 'object-cover'
                  }`}
                />
              </div>
              <div className="px-4.5 py-3.5 flex items-center justify-between gap-2 bg-white border-t border-[#E5ECEF]">
                <span className="text-[16.5px] font-semibold text-[#263746] group-hover:text-[#079B91] transition-colors">
                  {c} #{i + 1}
                </span>
                <span className="text-[15.5px] font-bold text-[#079B91]">View</span>
              </div>
            </button>
          ))}
        </div>

        {limit < list.length && (
          <div className="mt-10 text-center">
            <button
              className="btn-teal inline-flex items-center gap-2 rounded-xl px-7 py-3.5 type-btn font-semibold cursor-pointer"
              onClick={() => setLimit(limit + 12)}
            >
              <span>Show more designs</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Dialog */}
      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        className="m-auto max-w-[96vw] rounded-2xl p-3 bg-white text-[#263746] shadow-2xl border border-[#E5ECEF] backdrop:bg-[#0F2730]/85"
      >
        <div className="flex items-center justify-between gap-4 pb-2.5 px-1 border-b border-[#E5ECEF] mb-3">
          <span className="font-display font-bold text-[19px] text-[#263746]">
            {c} — {open !== null ? `${open + 1} / ${list.length}` : ''}
          </span>
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close lightbox"
            className="w-9 h-9 rounded-lg hover:bg-[#EFFBF9] text-[#657582] hover:text-[#263746] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {open !== null && (
          <img
            src={img(list[open] ?? list[0])}
            alt={c}
            decoding="sync"
            className="max-h-[74vh] max-w-[90vw] mx-auto rounded-xl object-contain"
          />
        )}
        <div className="flex justify-center gap-3 pt-3">
          <button
            type="button"
            onClick={() => move(-1)}
            className="btn-outline-teal inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-[16px] font-semibold cursor-pointer"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            className="btn-teal inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-[16px] font-semibold cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </dialog>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO } from '../config/portfolio';

export const img = (n: number | string) => `/portfolio/${n}.jpg`;
export const DOMAINS = [
  { key: 'floor', title: 'Floor plans', text: '3D layouts and plans by plot area', cover: 3 },
  { key: 'elevation', title: 'Elevations', text: 'Modern, classic, Kerala and more', cover: 'hd-160' },
  { key: 'catalog', title: 'Catalog', text: 'Farm houses, apartments, commercial', cover: 'hd-13' },
];

export function Showroom({ domain = 'elevation', onDomain }: { domain?: string; onDomain?: (d: string) => void }) {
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
  const move = (s: number) => setOpen((i) => ((i ?? 0) + s + list.length) % list.length);
  const tab = (on: boolean) => `rounded-full px-4 py-2 text-sm border ${on ? 'bg-[#2E080F] text-[#FBF6EE] border-[#2E080F]' : 'border-[#2E080F]/25'}`;

  return (
    <section id="showroom" className="bg-[#FBF6EE] text-[#2A070D] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl sm:text-5xl mb-6">Explore our work</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {DOMAINS.map((x) => (
            <button key={x.key} aria-pressed={x.key === d} className={`${tab(x.key === d)} font-semibold`} onClick={() => (onDomain ?? setOwn)(x.key)}>{x.title}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {names.map((n) => (
            <button key={n} aria-pressed={n === c} className={tab(n === c)} onClick={() => setCat(n)}>{n} ({PORTFOLIO[d][n].length})</button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, limit).map((n, i) => (
            <button key={n} className="rounded-2xl overflow-hidden bg-white" onClick={() => setOpen(i)}>
              <img src={img(n)} alt={`${c} design ${i + 1}`} loading="lazy" className={`w-full aspect-[4/3] ${d === 'floor' ? 'object-contain' : 'object-cover'}`} />
            </button>
          ))}
        </div>
        {limit < list.length && <button className={`${tab(true)} mt-8`} onClick={() => setLimit(limit + 12)}>Show more</button>}
      </div>
      <dialog ref={dlg} onClose={() => setOpen(null)} className="m-auto max-w-[96vw] rounded-2xl p-2 bg-[#1B0408] text-[#FBF6EE] backdrop:bg-black/85">
        {open !== null && <img src={img(list[open] ?? list[0])} alt={c} className="max-h-[78vh] max-w-[92vw] mx-auto" />}
        <div className="flex justify-center gap-6 py-2">
          <button onClick={() => move(-1)}>Previous</button><button onClick={() => setOpen(null)}>Close</button><button onClick={() => move(1)}>Next</button>
        </div>
      </dialog>
    </section>
  );
}

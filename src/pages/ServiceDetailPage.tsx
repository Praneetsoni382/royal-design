import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getServiceBySlug } from '../config/servicesConfig';
import { SERVICE_GALLERY, SERVICE_PHOTOS } from '../config/servicePhotos';
import { img } from '../components/Showroom';
import { ConsultationForm } from '../components/ConsultationForm';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const s = getServiceBySlug(useParams().slug ?? '');
  const [big, setBig] = useState<string | null>(null);
  if (!s) return <NotFoundPage />;
  return (
    <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
      <Link to="/services" className="text-sm text-[#EBD09B]">Back to services</Link>
      <h1 className="font-display text-4xl sm:text-6xl mt-3">{s.title}</h1>
      <p className="max-w-2xl mt-3">{s.summary}</p>
      <ul className="list-disc pl-5 mt-4 text-sm">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
      <img src={img(SERVICE_PHOTOS[s.slug])} alt={s.title} className="w-full max-h-[70vh] object-cover rounded-3xl mt-8" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
        {SERVICE_GALLERY[s.slug].map((n, i) => (
          <button key={n} onClick={() => setBig(n)}><img src={img(n)} alt={`${s.title} ${i + 1}`} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl" /></button>
        ))}
      </div>
      {big && (
        <button aria-label="Close image" onClick={() => setBig(null)} className="fixed inset-0 z-[100] bg-black/90 p-4 flex items-center justify-center">
          <img src={img(big)} alt={s.title} className="max-h-full max-w-full" />
        </button>
      )}
      <h2 className="font-display text-4xl mt-14 mb-6">Discuss your project</h2>
      <ConsultationForm />
    </div>
  );
}

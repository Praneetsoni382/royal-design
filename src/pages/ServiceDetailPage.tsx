import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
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
    <div className="bg-white text-[#263746]">
      <section className="py-12 sm:py-16 bg-[#EFFBF9] border-b border-[#E5ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#079B91] hover:text-[#087F86] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to services</span>
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#263746] mt-4">
            {s.title}
          </h1>
          <p className="max-w-2xl mt-3 text-base text-[#657582] leading-relaxed">{s.summary}</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-6">
            {s.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-start gap-2.5 text-sm font-medium text-[#263746] bg-white border border-[#E5ECEF] rounded-xl px-4 py-3"
              >
                <Check className="w-4 h-4 text-[#079B91] mt-0.5 shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="rounded-3xl overflow-hidden border border-[#E5ECEF] shadow-[0_14px_38px_rgba(38,55,70,0.08)]">
          <img
            src={img(SERVICE_PHOTOS[s.slug])}
            alt={s.title}
            loading="eager"
            decoding="async"
            className="w-full max-h-[68vh] object-cover"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-8">
          {SERVICE_GALLERY[s.slug].map((n, i) => (
            <button
              key={n}
              onClick={() => setBig(n)}
              className="arch-card group rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="overflow-hidden aspect-[4/3] bg-[#EFFBF9]">
                <img
                  src={img(n)}
                  alt={`${s.title} ${i + 1}`}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>

        {big && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setBig(null)}
            className="fixed inset-0 z-[100] bg-[#0F2730]/90 p-4 flex items-center justify-center"
          >
            <button
              aria-label="Close image"
              onClick={() => setBig(null)}
              className="fixed top-5 right-5 w-10 h-10 rounded-full bg-white text-[#263746] flex items-center justify-center shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={img(big)}
              alt={s.title}
              className="max-h-[86vh] max-w-[92vw] rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

        <div className="mt-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#263746] mb-6">
            Discuss your project
          </h2>
          <ConsultationForm defaultProjectType={s.title} />
        </div>
      </div>
    </div>
  );
}

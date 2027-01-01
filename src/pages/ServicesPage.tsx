import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../config/servicesConfig';
import { SERVICE_PHOTOS } from '../config/servicePhotos';
import { img } from '../components/Showroom';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta(
    'Services',
    'Architecture, interior, elevation, floor planning, commercial, farmhouse and landscape design.'
  );
  return (
    <div className="bg-white text-[#263746]">
      <section className="py-14 sm:py-20 bg-[#EFFBF9] border-b border-[#E5ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="type-eyebrow uppercase text-[#079B91] mb-3">
            What We Do
          </p>
          <h1 className="type-page-hero font-extrabold text-[#263746]">
            Our <span className="teal-gradient-text">Services</span>
          </h1>
          <p className="mt-4 type-lead text-[#657582] max-w-3xl">
            Comprehensive architectural, residential, elevation, floor planning, and interior design services tailored to every plot and vision.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="arch-card group rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="overflow-hidden aspect-[4/3] bg-[#EFFBF9]">
                <img
                  src={img(SERVICE_PHOTOS[s.slug])}
                  alt={s.title}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="type-card-title font-bold text-[#263746] group-hover:text-[#079B91] transition-colors">
                    {s.title}
                  </h2>
                  <p className="text-[16.5px] text-[#657582] mt-2.5 line-clamp-3 leading-relaxed">
                    {s.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[16.5px] font-bold text-[#079B91]">
                  <span>Explore service</span>
                  <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

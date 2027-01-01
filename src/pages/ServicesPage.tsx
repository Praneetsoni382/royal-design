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
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#079B91] mb-3">
            What We Do
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#263746] leading-[1.08]">
            Our <span className="teal-gradient-text">Services</span>
          </h1>
          <p className="mt-4 text-base text-[#657582] max-w-2xl leading-relaxed">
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
                  <h2 className="font-display text-2xl font-bold text-[#263746] group-hover:text-[#079B91] transition-colors">
                    {s.title}
                  </h2>
                  <p className="text-sm text-[#657582] mt-2 line-clamp-2 leading-relaxed">
                    {s.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#079B91]">
                  <span>Explore service</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { SERVICES } from '../config/servicesConfig';
import { SERVICE_PHOTOS } from '../config/servicePhotos';
import { img } from '../components/Showroom';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta('Services', 'Architecture, interior, elevation, floor planning, commercial, farmhouse and landscape design.');
  return (
    <section className="max-w-7xl mx-auto px-4 pt-28 pb-16">
      <h1 className="font-display text-4xl sm:text-6xl mb-10">Our services</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <Link key={s.slug} to={`/services/${s.slug}`} className="relative block h-96 rounded-3xl overflow-hidden">
            <img src={img(SERVICE_PHOTOS[s.slug])} alt={s.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 p-5 pt-24 bg-gradient-to-t from-[#160306] via-[#160306]/80 to-transparent">
              <span className="font-display text-3xl block text-[#FBF6EE]">{s.title}</span>
              <span className="text-sm text-[#F4E9D8]/85 line-clamp-2">{s.summary}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Eye, Info } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { STUDIO_BENEFITS } from '../config/assetsConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Studio',
    'Learn about Royal House Design’s architectural philosophy grounded in Vision, Precision, and Excellence.'
  );

  return (
    <div className="bg-[#1B0408] text-[#F4E9D8]">
      {/* Page Hero */}
      <section className="py-16 sm:py-22 bg-gradient-to-b from-[#2D080E] to-[#1D0408] border-b border-[#DFB977]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DFB977] mb-3">
            About Royal House Design
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#FBF6EE] max-w-3xl leading-[1.08]">
            Calm Architecture.
            <span className="block gold-gradient-text">Honest Design Practice.</span>
          </h1>
          <p className="mt-5 text-base text-[#F4E9D8]/80 max-w-2xl leading-relaxed">
            Royal House Design is conceived as a premium architectural, residential, elevation, floor-planning, and interior design studio experience—focused on spaces that balance elegance, daylight, proportion, and practical living.
          </p>
        </div>
      </section>

      {/* Cream Editorial Band */}
      <section className="cream-section py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A070D]">
              Every Space Has a Story. Let&apos;s Design Yours.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#3D161D]/86 leading-relaxed">
              Rather than forcing every plot into the same formula, our design language adapts across Modern, Ultra Modern, Classic, Traditional, and Kerala Pattern vocabularies—shaped by site climate, family routine, and aesthetic aspiration.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Eye, label: 'Vision', text: 'Clarity on how you wish to live and use each room.' },
                { icon: Compass, label: 'Precision', text: 'Disciplined zoning, circulation, and elevation rhythm.' },
                { icon: Award, label: 'Excellence', text: 'Refined craft across drawings, lighting, and material tone.' },
              ].map(({ icon: Icon, label, text }) => (
                <div key={label} className="rounded-2xl bg-[#FBF6EE] border border-[#C9A25E]/40 p-4">
                  <Icon className="w-5 h-5 text-[#7B1E2C] mb-2" />
                  <h3 className="font-display text-xl font-semibold text-[#2A070D]">{label}</h3>
                  <p className="text-xs text-[#4A1C24]/80 mt-1">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#C9A25E]/45 shadow-xl relative">
              <img
                src="/portfolio/hd-82.jpg"
                alt="Conceptual warm ivory architectural living space mood image"
                loading="eager"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
              <span className="absolute bottom-3 left-3 right-3 text-center text-[10.5px] bg-[#160306]/80 text-[#EBD09B] px-3 py-1 rounded-full">
                Conceptual Mood Study — Real studio project gallery awaiting upload
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Transparency / Studio Details Pending Card */}
      <section className="py-16 sm:py-22 bg-[#22050A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl mehroon-card p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4 border-[#DFB977]/35">
            <span className="w-11 h-11 rounded-full bg-[#3D0A12] border border-[#DFB977]/45 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-[#DFB977]" />
            </span>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#EBD09B]">
                Transparency First — Verified Studio Profile Pending
              </h2>
              <p className="text-sm text-[#F4E9D8]/80 mt-2 leading-relaxed max-w-3xl">
                This showroom intentionally omits invented founding years, team biographies, project counts, awards, and testimonials. You can add verified studio history, credentials, and contact details directly inside{' '}
                <code className="text-[#EBD09B]">src/config/studioConfig.ts</code> and{' '}
                <code className="text-[#EBD09B]">src/config/assetsConfig.ts</code>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STUDIO_BENEFITS.map((b) => (
              <div key={b.id} className="rounded-2xl mehroon-surface p-6">
                <h3 className="font-display text-2xl text-[#FBF6EE]">{b.title}</h3>
                <p className="mt-2 text-sm text-[#F4E9D8]/75 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold gold-pill-btn"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#DFB977]/45 text-[#EBD09B] text-sm hover:bg-[#DFB977]/12 transition-colors"
            >
              <span>Start a Conversation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

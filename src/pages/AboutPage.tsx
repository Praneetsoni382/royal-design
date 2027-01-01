import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Eye } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { STUDIO_BENEFITS } from '../config/assetsConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Studio',
    'Learn about Royal House Design’s architectural philosophy grounded in Vision, Precision, and Excellence.'
  );

  return (
    <div className="bg-white text-[#263746]">
      {/* Page Hero */}
      <section className="py-14 sm:py-20 bg-[#EFFBF9] border-b border-[#E5ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#079B91] mb-3">
            About Royal House Design
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#263746] max-w-3xl leading-[1.08]">
            Calm Architecture.
            <span className="block teal-gradient-text mt-1">Honest Design Practice.</span>
          </h1>
          <p className="mt-5 text-base text-[#657582] max-w-2xl leading-relaxed">
            Royal House Design is a contemporary architectural, residential, elevation, floor-planning, and interior design studio focused on spaces that balance elegance, daylight, proportion, and practical living.
          </p>
        </div>
      </section>

      {/* Editorial Split Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#263746] leading-tight">
              Every Space Has a Story. Let&apos;s Design Yours.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#657582] leading-relaxed">
              Rather than forcing every plot into the same formula, our design language adapts across Modern, Ultra Modern, Classic, Traditional, and Kerala Pattern vocabularies—shaped by site climate, family routine, and aesthetic aspiration.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Eye, label: 'Vision', text: 'Clarity on how you wish to live and use each room.' },
                { icon: Compass, label: 'Precision', text: 'Disciplined zoning, circulation, and elevation rhythm.' },
                { icon: Award, label: 'Excellence', text: 'Refined craft across drawings, lighting, and material tone.' },
              ].map(({ icon: Icon, label, text }) => (
                <div key={label} className="arch-card rounded-2xl p-5">
                  <span className="w-10 h-10 rounded-xl bg-[#EFFBF9] text-[#079B91] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#263746]">{label}</h3>
                  <p className="text-xs text-[#657582] mt-1 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E5ECEF] shadow-[0_18px_42px_rgba(38,55,70,0.1)] bg-white">
              <img
                src="/portfolio/hd-82.jpg"
                alt="Modern residential architectural facade concept study"
                loading="eager"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles Band */}
      <section className="py-16 sm:py-20 bg-[#EFFBF9] border-t border-[#E5ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#079B91] mb-2">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#263746]">
              Design Discipline Built Around You
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STUDIO_BENEFITS.map((b) => (
              <div key={b.id} className="arch-card rounded-2xl p-6">
                <span className="block w-8 h-1 rounded-full bg-[#079B91] mb-4" />
                <h3 className="font-display text-xl font-bold text-[#263746]">{b.title}</h3>
                <p className="mt-2 text-sm text-[#657582] leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/services"
              className="btn-teal inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="btn-outline-teal inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold"
            >
              <span>Start a Conversation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Box,
  Download,
  FileText,
  Maximize2,
  Upload,
} from 'lucide-react';
import {
  FLOOR_PLAN_SLOTS,
  FloorLevelFilter,
  FloorPlanSlot,
} from '../config/assetsConfig';
import { ArchitecturalMotif } from '../components/ArchitecturalMotif';
import { PlanZoomViewer } from '../components/PlanZoomViewer';
import { usePageMeta } from '../hooks/usePageMeta';

const FLOOR_LEVELS: FloorLevelFilter[] = [
  'All Floors',
  'Ground Floor',
  'First Floor',
  'Second Floor',
  'Terrace / Roof',
];

export const FloorPlansPage: React.FC = () => {
  usePageMeta(
    'Floor Plan Explorer',
    'Inspect floor-separated architectural plan templates with full-screen zoom/pan, PDF viewing, downloads, and custom-plan inquiries.'
  );

  const [floorFilter, setFloorFilter] = useState<FloorLevelFilter>('All Floors');
  const [areaFilter, setAreaFilter] = useState<'all' | 'under-1500' | '1500-2500' | 'over-2500'>('all');
  const [activePlan, setActivePlan] = useState<FloorPlanSlot | null>(null);
  const [localFile, setLocalFile] = useState<{ url: string; type: 'image' | 'pdf'; name: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Verified area filters ONLY activate when real non-null verifiedAreaSqFt data exists!
  const hasVerifiedAreas = useMemo(
    () => FLOOR_PLAN_SLOTS.some((p) => typeof p.verifiedAreaSqFt === 'number' && p.verifiedAreaSqFt > 0),
    []
  );

  const filteredPlans = useMemo(() => {
    return FLOOR_PLAN_SLOTS.filter((plan) => {
      if (floorFilter !== 'All Floors' && plan.floorLevel !== floorFilter) return false;
      if (hasVerifiedAreas && areaFilter !== 'all') {
        const a = plan.verifiedAreaSqFt;
        if (a === null) return false;
        if (areaFilter === 'under-1500' && a >= 1500) return false;
        if (areaFilter === '1500-2500' && (a < 1500 || a > 2500)) return false;
        if (areaFilter === 'over-2500' && a <= 2500) return false;
      }
      return true;
    });
  }, [floorFilter, areaFilter, hasVerifiedAreas]);

  const handleLocalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localFile?.url) URL.revokeObjectURL(localFile.url);
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const nextUrl = URL.createObjectURL(file);
    const info = { url: nextUrl, type: isPdf ? ('pdf' as const) : ('image' as const), name: file.name };
    setLocalFile(info);
    setActivePlan({
      id: 'local-preview',
      title: `Local Preview — ${file.name}`,
      floorLevel: 'Ground Floor',
      verifiedAreaSqFt: null,
      statusLabel: 'Browser-Only Preview',
      approvalNotice: 'Previewed locally in your browser — never uploaded or claimed as studio-approved.',
      description: 'Inspect your own plan image or PDF with full-screen zoom, pan, and theme controls.',
      imageUrl: isPdf ? null : nextUrl,
      pdfUrl: isPdf ? nextUrl : null,
      isSampleTemplate: false,
      zoneLabels: [],
    });
    e.target.value = '';
  };

  return (
    <div className="bg-[#FFFFFF] text-[#657582] min-h-[82vh]">
      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#FFFFFF] to-[#FFFFFF] border-b border-[#079B91]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#079B91] mb-2">
              Structured Architectural Sheets
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#EFFBF9]">
              Floor Plan <span className="teal-gradient-text">Explorer</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#657582]/78 max-w-2xl leading-relaxed">
              Separate levels clearly, open full-screen zoom/pan inspection, preview or download public blank conceptual PDF sheets, and bridge straight into the 360° spatial preview.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,application/pdf"
              onChange={handleLocalFile}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#079B91]/50 text-[#079B91] text-xs sm:text-sm font-medium hover:bg-[#079B91]/12 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Preview Local Plan / PDF</span>
            </button>
            <Link
              to="/preview-360"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold btn-teal"
            >
              <Box className="w-4 h-4" />
              <span>360° Preview</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Honest No-Approval / No-Fake-Dimensions Notice */}
        <div className="rounded-2xl bg-[#FFFFFF]/80 border border-[#079B91]/35 p-4 sm:p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#079B91] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#657582]/86 leading-relaxed">
            <strong className="text-[#079B91]">Honest Documentation Notice:</strong> No room dimensions or municipality approval statuses are fabricated. Current sheets are blank public conceptual templates showing how verified studio drawings and PDFs will display once added in{' '}
            <code className="text-[#079B91]">src/config/assetsConfig.ts</code>.
          </div>
        </div>

        {/* Floor Level Separation + Verified Area Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#079B91]/18 pb-5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FLOOR_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFloorFilter(level)}
                aria-pressed={floorFilter === level}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                  floorFilter === level
                    ? 'btn-teal border-transparent font-semibold'
                    : 'border-[#079B91]/30 text-[#657582]/80 hover:border-[#079B91]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#079B91]/85 uppercase tracking-[0.16em] text-[10.5px]">
              Verified Area Filter:
            </span>
            {hasVerifiedAreas ? (
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all' as const, label: 'All Verified' },
                  { id: 'under-1500' as const, label: '< 1,500 sq ft' },
                  { id: '1500-2500' as const, label: '1,500–2,500 sq ft' },
                  { id: 'over-2500' as const, label: '> 2,500 sq ft' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAreaFilter(opt.id)}
                    className={`px-3 py-1 rounded-full border cursor-pointer ${
                      areaFilter === opt.id
                        ? 'bg-[#079B91] text-[#FFFFFF] border-[#079B91] font-semibold'
                        : 'border-[#079B91]/28 text-[#657582]/75'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <span className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#079B91]/25 text-[#657582]/60 italic">
                Activates automatically once verified sq ft data is added
              </span>
            )}
          </div>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPlans.map((plan) => (
            <article key={plan.id} className="rounded-3xl overflow-hidden arch-card flex flex-col">
              <button
                type="button"
                onClick={() => {
                  setLocalFile(null);
                  setActivePlan(plan);
                }}
                className="relative aspect-[16/9] border-b border-[#079B91]/20 overflow-hidden group cursor-pointer text-left"
              >
                {plan.imageUrl ? (
                  <img
                    src={plan.imageUrl}
                    alt={plan.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ArchitecturalMotif variant={plan.floorLevel === 'Terrace / Roof' ? 'plan-3d' : 'plan-2d'} />
                )}
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-[0.18em] bg-[#FFFFFF]/88 border border-[#079B91]/40 text-[#079B91] px-2.5 py-1 rounded-full">
                  {plan.floorLevel} &middot; {plan.statusLabel}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-xs bg-[#FFFFFF]/88 border border-[#079B91]/45 text-[#079B91] px-3 py-1.5 rounded-full group-hover:bg-[#FFFFFF]">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full-Screen Zoom</span>
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="font-display text-2xl text-[#EFFBF9]">{plan.title}</h2>
                <p className="text-xs sm:text-sm text-[#657582]/74 mt-2 leading-relaxed">
                  {plan.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {plan.zoneLabels.map((z) => (
                    <span
                      key={z}
                      className="px-2.5 py-1 rounded-lg text-[11px] bg-[#FFFFFF] border border-[#079B91]/22 text-[#079B91]/90"
                    >
                      {z}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-[#079B91]/15 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLocalFile(null);
                      setActivePlan(plan);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold btn-teal cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect Zoom/Pan</span>
                  </button>

                  {plan.pdfUrl ? (
                    <>
                      <a
                        href={plan.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#079B91]/45 text-[#079B91] text-xs hover:bg-[#079B91]/12"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Sample PDF</span>
                      </a>
                      <a
                        href={plan.pdfUrl}
                        download
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#657582]/25 text-[#657582]/85 text-xs hover:bg-white/10"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    </>
                  ) : (
                    <span className="text-[11px] italic text-[#657582]/50">
                      PDF sheet pending upload
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Custom Plan Inquiry CTA */}
        <div className="rounded-3xl aqua-section p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#079B91]/50">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#263746]">
              Tailored Layouts
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF] mt-1">
              Need a Custom Floor Plan for Your Plot?
            </h2>
            <p className="text-sm text-[#263746]/82 mt-2 max-w-xl">
              Share your plot dimensions (if measured), room priorities, and preferred number of floors to begin a custom 2D or 3D floor-planning inquiry.
            </p>
          </div>
          <Link
            to={`/contact?service=${encodeURIComponent('2D Floor Planning')}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFFFFF] text-[#079B91] text-sm font-semibold hover:bg-[#440D17] transition-colors shrink-0"
          >
            <span>Request Custom Plan</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {activePlan && (
        <PlanZoomViewer
          plan={activePlan}
          localFileUrl={localFile?.url || null}
          localFileType={localFile?.type || null}
          onClose={() => setActivePlan(null)}
        />
      )}
    </div>
  );
};

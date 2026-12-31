import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ImagePlus, Layers, Maximize2, Trash2 } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CATEGORY_GROUPS,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../config/assetsConfig';
import { ArchitecturalMotif } from '../components/ArchitecturalMotif';
import { LightboxViewer } from '../components/LightboxViewer';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProjectsPage: React.FC = () => {
  usePageMeta(
    'Portfolio & Digital Showroom',
    'Browse Royal House Design portfolio slots across Modern, Ultra Modern, Classic, Traditional, Kerala Pattern, Residential, Apartments, Commercial, Hotels, Farmhouses, Landscape, Interior, 2D Plans, and 3D Plans.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as PortfolioCategory) || 'All';
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>(
    PORTFOLIO_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [localItems, setLocalItems] = useState<PortfolioItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const param = searchParams.get('category') as PortfolioCategory | null;
    if (param && PORTFOLIO_CATEGORIES.includes(param)) {
      setSelectedCategory(param);
    }
  }, [searchParams]);

  // Cleanup local preview object URLs
  useEffect(() => {
    return () => {
      localItems.forEach((item) => {
        if (item.imageUrl?.startsWith('blob:')) URL.revokeObjectURL(item.imageUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const allItems = useMemo(() => [...localItems, ...PORTFOLIO_ITEMS], [localItems]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return allItems;
    return allItems.filter((item) =>
      item.categories.includes(selectedCategory as Exclude<PortfolioCategory, 'All'>)
    );
  }, [allItems, selectedCategory]);

  const handleSelectCategory = (cat: PortfolioCategory) => {
    setSelectedCategory(cat);
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  const handleAddLocalImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const tagCat: Exclude<PortfolioCategory, 'All'> =
      selectedCategory === 'All' ? 'Modern' : (selectedCategory as Exclude<PortfolioCategory, 'All'>);

    const added: PortfolioItem[] = files.map((file, i) => ({
      id: `local-${Date.now()}-${i}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      categories: [tagCat],
      groupId: 'grp-local',
      groupLabel: 'Local Browser Preview',
      aspect: i % 3 === 0 ? 'tall' : i % 2 === 0 ? 'wide' : 'landscape',
      imageUrl: URL.createObjectURL(file),
      altText: `Locally previewed studio image ${file.name}`,
      summary: 'Temporary browser-only preview. Save permanently under public/portfolio/ and list inside src/config/assetsConfig.ts.',
      isPlaceholder: false,
      motifKey: 'modern',
    }));
    setLocalItems((prev) => [...added, ...prev]);
    e.target.value = '';
  };

  const aspectHeightClass = (aspect: PortfolioItem['aspect']) => {
    switch (aspect) {
      case 'tall':
        return 'aspect-[3/4]';
      case 'square':
        return 'aspect-square';
      case 'wide':
        return 'aspect-[16/9]';
      default:
        return 'aspect-[4/3]';
    }
  };

  return (
    <div className="bg-[#1B0408] text-[#F4E9D8] min-h-[82vh]">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#2D080E] to-[#1D0408] border-b border-[#DFB977]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DFB977] mb-2">
              Digital Showroom &amp; Portfolio
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#FBF6EE]">
              A Gallery of <span className="gold-gradient-text">Design Slots</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#F4E9D8]/76 max-w-2xl leading-relaxed">
              Every slot below is ready to receive your actual project photography via{' '}
              <code className="text-[#EBD09B]">src/config/assetsConfig.ts</code>. No unrelated stock photos are misrepresented as company work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddLocalImages}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DFB977]/50 text-[#EBD09B] text-xs sm:text-sm font-medium hover:bg-[#DFB977]/12 cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Preview Local Images</span>
            </button>
            {localItems.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  localItems.forEach((i) => {
                    if (i.imageUrl?.startsWith('blob:')) URL.revokeObjectURL(i.imageUrl);
                  });
                  setLocalItems([]);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full border border-red-400/40 text-red-200 text-xs hover:bg-red-950/50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Local ({localItems.length})</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 sm:top-[72px] z-30 bg-[#1B0408]/95 backdrop-blur-md border-b border-[#DFB977]/18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-2.5">
          <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap md:overflow-visible no-scrollbar pb-0.5">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'gold-pill-btn border-transparent font-semibold'
                      : 'border-[#DFB977]/28 text-[#F4E9D8]/80 hover:border-[#DFB977] hover:text-[#EBD09B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#F4E9D8]/55">
            <span>
              Showing <strong className="text-[#EBD09B]">{filteredItems.length}</strong> showroom slot{filteredItems.length === 1 ? '' : 's'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </span>
            <span className="hidden md:inline">
              Groups: {PORTFOLIO_CATEGORY_GROUPS.map((g) => g.label).join(' · ')}
            </span>
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl mehroon-card p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <Layers className="w-10 h-10 text-[#DFB977] mx-auto mb-4" />
            <h2 className="font-display text-3xl text-[#FBF6EE]">
              No Assets Added in {selectedCategory} Yet
            </h2>
            <p className="mt-3 text-sm text-[#F4E9D8]/75 leading-relaxed">
              Use &ldquo;Preview Local Images&rdquo; above to test how your designs appear inside the lightbox, or add permanent entries in{' '}
              <code className="text-[#EBD09B]">src/config/assetsConfig.ts</code>.
            </p>
            <button
              type="button"
              onClick={() => handleSelectCategory('All')}
              className="mt-6 px-6 py-2.5 rounded-full text-sm font-semibold gold-pill-btn cursor-pointer"
            >
              Show All Categories
            </button>
          </div>
        ) : (
          <div className="masonry-grid">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="masonry-item rounded-2xl overflow-hidden mehroon-card hover:border-[#DFB977]/60 transition-all group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB977]"
                >
                  <div className={`relative w-full overflow-hidden border-b border-[#DFB977]/20 ${aspectHeightClass(item.aspect)}`}>
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.altText}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <ArchitecturalMotif
                        variant={item.motifKey}
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute top-3 left-3 text-[10px] uppercase tracking-[0.16em] bg-[#160306]/82 border border-[#DFB977]/35 text-[#EBD09B] px-2.5 py-1 rounded-full">
                      {item.isPlaceholder ? 'Slot Ready' : 'Local Preview'}
                    </span>
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#160306]/82 border border-[#DFB977]/40 text-[#EBD09B] flex items-center justify-center opacity-80 group-hover:opacity-100">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#DFB977]/85">
                      {item.groupLabel}
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl text-[#FBF6EE] mt-1 leading-snug group-hover:text-[#EBD09B] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#F4E9D8]/72 mt-1.5 leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.categories.map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 rounded-full text-[10.5px] bg-[#1A0408] border border-[#DFB977]/25 text-[#EBD09B]/90"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl mehroon-surface p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl text-[#FBF6EE]">
              Have a Style Direction in Mind?
            </h2>
            <p className="text-sm text-[#F4E9D8]/75 mt-2 max-w-xl">
              Share your preferred style category and plot requirements to prepare a custom architectural consultation brief.
            </p>
          </div>
          <Link
            to={`/contact?style=${encodeURIComponent(selectedCategory === 'All' ? 'Modern' : selectedCategory)}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold gold-pill-btn shrink-0"
          >
            <span>Discuss a Similar Design</span>
          </Link>
        </div>
      </section>

      <LightboxViewer
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
      />
    </div>
  );
};

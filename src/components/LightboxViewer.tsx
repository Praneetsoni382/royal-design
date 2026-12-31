import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PortfolioItem } from '../config/assetsConfig';
import { ArchitecturalMotif } from './ArchitecturalMotif';

interface LightboxViewerProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxViewer: React.FC<LightboxViewerProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, origX: 0, origY: 0 });
  const touchSwipeRef = useRef<number | null>(null);

  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(2))));
      if (e.key === '-') setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (!item || activeIndex === null) return null;

  const related = items
    .map((candidate, idx) => ({ candidate, idx }))
    .filter(({ candidate }) => candidate.groupId === item.groupId);

  const handleZoomIn = () => setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.5).toFixed(2)));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoom > 1) {
      setDragging(true);
      dragStartRef.current = { x: e.clientX, y: e.clientY, origX: offset.x, origY: offset.y };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } else {
      touchSwipeRef.current = e.clientX;
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || zoom <= 1) return;
    setOffset({
      x: dragStartRef.current.origX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.origY + (e.clientY - dragStartRef.current.y),
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragging) {
      setDragging(false);
    } else if (touchSwipeRef.current !== null && items.length > 1) {
      const delta = e.clientX - touchSwipeRef.current;
      if (delta < -65) onChangeIndex((activeIndex + 1) % items.length);
      if (delta > 65) onChangeIndex((activeIndex - 1 + items.length) % items.length);
    }
    touchSwipeRef.current = null;
  };

  const primaryCategory = item.categories[0] || 'Modern';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        className="fixed inset-0 z-50 bg-[#0e0204]/96 backdrop-blur-md flex flex-col"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#DFB977]/22 bg-[#1B0408]/90">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFB977] truncate">
              {item.groupLabel} &middot; {activeIndex + 1} / {items.length}
            </p>
            <h2 className="font-display text-lg sm:text-xl text-[#FBF6EE] truncate">{item.title}</h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 disabled:opacity-35 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs text-[#F4E9D8]/80 w-10 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 4}
              aria-label="Zoom in"
              className="p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 disabled:opacity-35 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset zoom"
              className="hidden sm:inline-flex p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="ml-1 p-2 rounded-full bg-[#3D0A12] border border-[#DFB977]/45 text-[#F4E9D8] hover:bg-[#52101B] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Stage */}
        <div
          className="relative flex-1 overflow-hidden flex items-center justify-center p-4 sm:p-8 select-none"
          style={{ touchAction: zoom > 1 ? 'none' : 'pan-y', cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={() => (zoom > 1 ? handleReset() : setZoom(2))}
          onWheel={(e) => {
            if (e.deltaY < 0) handleZoomIn();
            else handleZoomOut();
          }}
        >
          <div
            className="w-full max-w-4xl aspect-[16/10] rounded-2xl overflow-hidden border border-[#DFB977]/30 shadow-2xl transition-transform duration-150"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
            }}
          >
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full h-full object-contain bg-[#120305]"
                draggable={false}
              />
            ) : (
              <div className="relative w-full h-full">
                <ArchitecturalMotif variant={item.motifKey} className="w-full h-full" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl bg-[#160306]/85 backdrop-blur-sm border border-[#DFB977]/30 px-4 py-2.5">
                  <span className="text-xs text-[#EBD09B]">
                    Honest Placeholder Slot — Ready for Studio Photography
                  </span>
                  <Maximize2 className="w-3.5 h-3.5 text-[#DFB977] shrink-0" />
                </div>
              </div>
            )}
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#1B0408]/90 border border-[#DFB977]/45 text-[#EBD09B] flex items-center justify-center hover:bg-[#3D0A12] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#1B0408]/90 border border-[#DFB977]/45 text-[#EBD09B] flex items-center justify-center hover:bg-[#3D0A12] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Footer Info + Grouped Related Strip */}
        <div className="border-t border-[#DFB977]/22 bg-[#1B0408]/95 px-4 sm:px-6 py-4">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap gap-1.5">
                {item.categories.map((cat) => (
                  <span
                    key={cat}
                    className="px-2.5 py-0.5 rounded-full text-[11px] bg-[#3D0A12] border border-[#DFB977]/30 text-[#EBD09B]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-[#F4E9D8]/78">{item.summary}</p>
              {related.length > 1 && (
                <div className="flex items-center gap-2 pt-1 overflow-x-auto no-scrollbar">
                  <span className="text-[11px] uppercase tracking-widest text-[#DFB977]/80 shrink-0">
                    Related:
                  </span>
                  {related.map(({ candidate, idx }) => (
                    <button
                      key={candidate.id}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap border transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? 'bg-[#DFB977] text-[#22050A] border-[#DFB977] font-semibold'
                          : 'border-[#DFB977]/30 text-[#F4E9D8]/75 hover:border-[#DFB977]'
                      }`}
                    >
                      {candidate.title.split('—')[0].trim()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to={`/contact?style=${encodeURIComponent(primaryCategory)}&topic=${encodeURIComponent(item.title)}`}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold gold-pill-btn shrink-0"
            >
              <span>Discuss a Similar Design</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

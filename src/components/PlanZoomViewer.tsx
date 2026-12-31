import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Grid,
  Moon,
  RotateCcw,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { FloorPlanSlot } from '../config/assetsConfig';

interface PlanZoomViewerProps {
  plan: FloorPlanSlot;
  localFileUrl?: string | null;
  localFileType?: 'image' | 'pdf' | null;
  onClose: () => void;
}

export const PlanZoomViewer: React.FC<PlanZoomViewerProps> = ({
  plan,
  localFileUrl = null,
  localFileType = null,
  onClose,
}) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [paperTheme, setPaperTheme] = useState<'cream' | 'dark'>('cream');
  const [showGrid, setShowGrid] = useState(true);
  const [viewMode, setViewMode] = useState<'sheet' | 'pdf'>(
    localFileType === 'pdf' ? 'pdf' : 'sheet'
  );
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0, origX: 0, origY: 0 });

  const activePdf = localFileType === 'pdf' && localFileUrl ? localFileUrl : plan.pdfUrl;
  const activeImage = localFileType === 'image' && localFileUrl ? localFileUrl : plan.imageUrl;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (viewMode !== 'sheet') return;
    setDragging(true);
    startRef.current = { x: e.clientX, y: e.clientY, origX: offset.x, origY: offset.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setOffset({
      x: startRef.current.origX + (e.clientX - startRef.current.x),
      y: startRef.current.origY + (e.clientY - startRef.current.y),
    });
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen plan viewer: ${plan.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#120306]"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#1E0409] border-b border-[#DFB977]/25">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFB977]">
            {plan.floorLevel} &middot; {plan.statusLabel}
          </p>
          <h2 className="font-display text-lg sm:text-xl text-[#FBF6EE] truncate">{plan.title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {activePdf && (
            <div className="inline-flex rounded-full border border-[#DFB977]/30 p-0.5 bg-[#140205]">
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'sheet' ? 'bg-[#DFB977] text-[#210509]' : 'text-[#F4E9D8]/75'
                }`}
              >
                Interactive Sheet
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'pdf' ? 'bg-[#DFB977] text-[#210509]' : 'text-[#F4E9D8]/75'
                }`}
              >
                PDF View
              </button>
            </div>
          )}

          {viewMode === 'sheet' && (
            <>
              <button
                type="button"
                onClick={() => setShowGrid((g) => !g)}
                title="Toggle drafting grid"
                aria-label="Toggle drafting grid"
                className={`p-2 rounded-full border border-[#DFB977]/30 cursor-pointer ${
                  showGrid ? 'bg-[#DFB977]/20 text-[#EBD09B]' : 'text-[#F4E9D8]/60'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaperTheme((t) => (t === 'cream' ? 'dark' : 'cream'))}
                title="Toggle blueprint / parchment background"
                aria-label="Toggle paper theme"
                className="p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 cursor-pointer"
              >
                {paperTheme === 'cream' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.25).toFixed(2))))}
                aria-label="Zoom out plan"
                className="p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#F4E9D8]/85 w-11 text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(4, Number((z + 0.25).toFixed(2))))}
                aria-label="Zoom in plan"
                className="p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset zoom and position"
                className="p-2 rounded-full border border-[#DFB977]/30 text-[#EBD09B] hover:bg-[#DFB977]/12 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}

          {activePdf && (
            <a
              href={activePdf}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold gold-pill-btn"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close floor plan viewer"
            className="p-2 rounded-full bg-[#3D0A12] border border-[#DFB977]/45 text-[#F4E9D8] hover:bg-[#52101B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Viewer Canvas */}
      {viewMode === 'pdf' && activePdf ? (
        <div className="flex-1 flex flex-col bg-[#1b060a]">
          <object
            data={activePdf}
            type="application/pdf"
            className="flex-1 w-full h-full min-h-[60vh]"
          >
            <div className="flex flex-col items-center justify-center h-full p-8 text-center gap-4">
              <FileText className="w-12 h-12 text-[#DFB977]" />
              <p className="font-display text-2xl text-[#EBD09B]">PDF Preview Unavailable Inline</p>
              <p className="text-sm text-[#F4E9D8]/75 max-w-md">
                Some mobile browsers prefer opening PDFs directly. Use the links below to inspect or download the sheet.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={activePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full gold-pill-btn text-sm font-semibold"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={activePdf}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DFB977]/50 text-[#EBD09B] text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      ) : (
        <div
          className={`flex-1 relative overflow-hidden flex items-center justify-center select-none ${
            paperTheme === 'cream'
              ? showGrid
                ? 'blueprint-grid-cream text-[#2E080F]'
                : 'bg-[#F6EDE0] text-[#2E080F]'
              : showGrid
              ? 'blueprint-grid-dark text-[#F4E9D8]'
              : 'bg-[#170609] text-[#F4E9D8]'
          }`}
          style={{ touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={(e) => {
            setZoom((z) =>
              e.deltaY < 0
                ? Math.min(4, Number((z + 0.15).toFixed(2)))
                : Math.max(0.6, Number((z - 0.15).toFixed(2)))
            );
          }}
        >
          <div
            className="w-full max-w-4xl p-6 sm:p-10 transition-transform duration-100"
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}
          >
            {activeImage ? (
              <img
                src={activeImage}
                alt={plan.title}
                draggable={false}
                className="w-full h-auto rounded-lg border border-[#DFB977]/45 shadow-2xl"
              />
            ) : (
              <div
                className={`rounded-xl border-2 p-6 sm:p-8 shadow-2xl ${
                  paperTheme === 'cream'
                    ? 'border-[#3D0A12] bg-[#FAF3E8]/90'
                    : 'border-[#DFB977]/70 bg-[#22060B]/88'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-current/20">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] opacity-70">
                      Conceptual Blank Architectural Sheet — Not To Scale
                    </p>
                    <h3 className="font-display text-2xl font-semibold mt-0.5">{plan.floorLevel}</h3>
                  </div>
                  <div className="text-right text-[11px] opacity-75">
                    <p>Area: {plan.verifiedAreaSqFt ? `${plan.verifiedAreaSqFt} sq ft (verified)` : 'Not verified yet'}</p>
                    <p>Status: {plan.isSampleTemplate ? 'Blank Template' : 'Studio Drawing'}</p>
                  </div>
                </div>

                {/* Schematic architectural zoning boxes with honest TBD labels */}
                <div className="grid grid-cols-2 gap-4 my-6">
                  {plan.zoneLabels.map((zone, idx) => (
                    <div
                      key={zone}
                      className={`p-5 sm:p-7 rounded-lg border-2 border-dashed flex flex-col justify-between min-h-[120px] ${
                        paperTheme === 'cream'
                          ? 'border-[#661724]/50 bg-[#F1E3CE]/45'
                          : 'border-[#DFB977]/40 bg-[#320911]/45'
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">
                        Zone 0{idx + 1}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-medium mt-3">{zone}</span>
                      <span className="text-[11px] opacity-60 mt-1">Dimensions pending verified plan</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-current/20 flex flex-wrap items-center justify-between gap-2 text-[11px] opacity-75">
                  <span>{plan.approvalNotice}</span>
                  <span>Drag to pan &middot; Scroll or +/- to zoom</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Honest Disclaimer Footer Bar */}
      <div className="px-4 sm:px-6 py-2 bg-[#160306] border-t border-[#DFB977]/20 text-[11px] text-[#F4E9D8]/70 flex flex-wrap items-center justify-between gap-2">
        <span>{plan.approvalNotice}</span>
        <span>Not for construction or municipal submission.</span>
      </div>
    </div>
  );
};

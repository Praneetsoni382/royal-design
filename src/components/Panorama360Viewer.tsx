import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Panorama360Slot } from '../config/assetsConfig';

interface Panorama360ViewerProps {
  rooms: Panorama360Slot[];
  initialRoomId?: string;
}

/**
 * Interactive HTML5 Canvas 360° equirectangular preview experience.
 * - If a room has a real 2:1 equirectangular image (or user loads one locally),
 *   it renders a true drag-to-look spherical panorama using equirectangular projection.
 * - Otherwise, it renders an honest, interactive architectural spatial compass dome
 *   so users can drag 360° right away without portraying fake photography as real work.
 */
export const Panorama360Viewer: React.FC<Panorama360ViewerProps> = ({
  rooms,
  initialRoomId,
}) => {
  const [activeRoomId, setActiveRoomId] = useState(initialRoomId || rooms[0].id);
  const [localImages, setLocalImages] = useState<Record<string, string>>({});
  const [yaw, setYaw] = useState(0); // degrees -180..180
  const [pitch, setPitch] = useState(0); // degrees -60..60
  const [fov, setFov] = useState(72); // degrees 45..100
  const [autoRotate, setAutoRotate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeNote, setActiveNote] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImgRef = useRef<HTMLImageElement | null>(null);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const room = rooms.find((r) => r.id === activeRoomId) || rooms[0];
  const currentImageUrl = localImages[room.id] || room.imageUrl;

  // Cleanup local object URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(localImages).forEach((url) => URL.revokeObjectURL(url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load equirectangular image when present
  useEffect(() => {
    if (!currentImageUrl) {
      loadedImgRef.current = null;
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImgRef.current = img;
    };
    img.src = currentImageUrl;
  }, [currentImageUrl]);

  // Respect prefers-reduced-motion for autoRotate
  useEffect(() => {
    if (!autoRotate) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAutoRotate(false);
      return;
    }
    const id = window.setInterval(() => {
      setYaw((y) => {
        const next = y + 0.35;
        return next > 180 ? next - 360 : next;
      });
    }, 16);
    return () => window.clearInterval(id);
  }, [autoRotate]);

  // Draw canvas frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const img = loadedImgRef.current;
    if (img && currentImageUrl) {
      // Cylindrical/panoramic projection of a 2:1 equirectangular image
      const zoomScale = 75 / fov;
      const drawHeight = height * Math.max(1.05, zoomScale * 1.15);
      const drawWidth = Math.max(width * 2.2 * zoomScale, drawHeight * 2);
      const normYaw = (((yaw % 360) + 360) % 360) / 360;
      const baseX = -normYaw * drawWidth + width / 2;
      const pitchShift = (pitch / 60) * ((drawHeight - height) * 0.48 + 30);
      const drawY = (height - drawHeight) / 2 + pitchShift;

      ctx.fillStyle = '#180408';
      ctx.fillRect(0, 0, width, height);

      // Wrap horizontally for seamless 360° loop
      for (let tile = -1; tile <= 1; tile++) {
        ctx.drawImage(img, baseX + tile * drawWidth, drawY, drawWidth, drawHeight);
      }
      return;
    }

    // Honest Architectural Spatial Compass Dome (Royal Mehroon, Gold, Cream wireframe)
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#1B0409');
    grad.addColorStop(0.45, '#350912');
    grad.addColorStop(0.55, '#29070D');
    grad.addColorStop(1, '#120306');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const horizonY = height * 0.5 + (pitch / 60) * (height * 0.34);
    const scaleX = width / fov;

    // Warm horizon glow
    const glow = ctx.createRadialGradient(width / 2, horizonY, 20, width / 2, horizonY, width * 0.65);
    glow.addColorStop(0, 'rgba(223, 185, 119, 0.22)');
    glow.addColorStop(1, 'rgba(223, 185, 119, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Draw spherical latitude curves
    ctx.strokeStyle = 'rgba(223, 185, 119, 0.16)';
    ctx.lineWidth = 1;
    [-45, -30, -15, 0, 15, 30, 45].forEach((lat) => {
      const y = horizonY - (lat / 60) * (height * 0.44) * (72 / fov);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      if (lat === 0) {
        ctx.strokeStyle = 'rgba(223, 185, 119, 0.42)';
        ctx.lineWidth = 1.4;
      } else {
        ctx.strokeStyle = 'rgba(223, 185, 119, 0.14)';
        ctx.lineWidth = 1;
      }
      ctx.stroke();
    });

    // Draw spherical longitude meridians every 15° + compass directions
    const compassLabels: Record<number, string> = {
      0: 'NORTH • MAIN AXIS',
      90: 'EAST • DAYLIGHT',
      180: 'SOUTH • REAR ZONE',
      [-180]: 'SOUTH • REAR ZONE',
      [-90]: 'WEST • EVENING AXIS',
    };

    for (let deg = -180; deg <= 180; deg += 15) {
      let delta = deg - yaw;
      while (delta > 180) delta -= 360;
      while (delta < -180) delta += 360;
      if (Math.abs(delta) > fov * 0.72) continue;

      const x = width / 2 + delta * scaleX;
      const isMajor = deg % 90 === 0;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.strokeStyle = isMajor ? 'rgba(235, 208, 155, 0.36)' : 'rgba(223, 185, 119, 0.11)';
      ctx.lineWidth = isMajor ? 1.5 : 1;
      ctx.stroke();

      // Wall framing rectangle hinting at architectural elevation shell
      if (isMajor && deg !== 180) {
        ctx.strokeStyle = 'rgba(244, 233, 216, 0.18)';
        ctx.strokeRect(x - 105 * (72 / fov), horizonY - 95 * (72 / fov), 210 * (72 / fov), 165 * (72 / fov));
      }

      if (compassLabels[deg]) {
        ctx.fillStyle = '#EBD09B';
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(compassLabels[deg], x, horizonY - 14);
        ctx.fillStyle = 'rgba(244, 233, 216, 0.5)';
        ctx.font = '10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`${deg === -180 ? 180 : (deg + 360) % 360}°`, x, horizonY + 18);
      }
    }

    // Center subtle crosshair
    ctx.strokeStyle = 'rgba(235, 208, 155, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 10, 0, Math.PI * 2);
    ctx.stroke();
  }, [yaw, pitch, fov, currentImageUrl, activeRoomId]);

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    setAutoRotate(false);
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    setYaw((prev) => {
      let next = prev - dx * 0.24 * (fov / 72);
      if (next > 180) next -= 360;
      if (next < -180) next += 360;
      return next;
    });
    setPitch((prev) => Math.max(-55, Math.min(55, prev + dy * 0.18)));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleLocalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setLocalImages((prev) => {
      if (prev[room.id]) URL.revokeObjectURL(prev[room.id]);
      return { ...prev, [room.id]: url };
    });
    setActiveNote(`Loaded local 360° preview "${file.name}" (stays inside your browser only).`);
    e.target.value = '';
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const displayHeading = Math.round(((yaw % 360) + 360) % 360);

  return (
    <div ref={containerRef} className="rounded-3xl overflow-hidden mehroon-surface shadow-2xl">
      {/* Room Selector Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#1E0409] border-b border-[#DFB977]/22">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
          {rooms.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setActiveRoomId(r.id);
                setYaw(0);
                setPitch(0);
                setActiveNote(null);
              }}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                r.id === room.id
                  ? 'gold-pill-btn font-semibold'
                  : 'border border-[#DFB977]/30 text-[#F4E9D8]/80 hover:border-[#DFB977]'
              }`}
            >
              {r.roomLabel}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleLocalUpload}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#DFB977]/45 text-[#EBD09B] text-xs font-medium hover:bg-[#DFB977]/12 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Test Local 360° Image</span>
          </button>
        </div>
      </div>

      {/* Interactive Viewport */}
      <div
        className="relative w-full h-[380px] sm:h-[480px] lg:h-[520px] select-none overflow-hidden"
        style={{ touchAction: 'none', cursor: 'grab' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={(e) => {
          setFov((f) => Math.max(45, Math.min(100, f + (e.deltaY > 0 ? 4 : -4))));
        }}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Projected Hotspots */}
        {room.hotspots.map((hs) => {
          let delta = hs.yaw - yaw;
          while (delta > 180) delta -= 360;
          while (delta < -180) delta += 360;
          if (Math.abs(delta) > fov * 0.48) return null;
          const leftPct = 50 + (delta / fov) * 100;
          const topPct = 50 + ((pitch - hs.pitch) / 60) * 34;

          return (
            <button
              key={hs.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (hs.targetRoomId) {
                  setActiveRoomId(hs.targetRoomId);
                  setYaw(0);
                  setPitch(0);
                }
                setActiveNote(`${hs.label}: ${hs.note}`);
              }}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1B0408]/90 border border-[#DFB977]/70 text-[#EBD09B] text-xs shadow-lg hover:bg-[#3D0A12] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-[#DFB977] animate-pulse" />
              <span>{hs.label}</span>
            </button>
          );
        })}

        {/* Status Pill Top Left */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-3">
          <div className="rounded-xl bg-[#160306]/82 backdrop-blur-md border border-[#DFB977]/35 px-3.5 py-2 max-w-md">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFB977]">
              {currentImageUrl ? 'Active 360° Equirectangular Preview' : 'Spatial Preview Shell • No Photo Loaded'}
            </p>
            <p className="text-xs text-[#F4E9D8]/85 mt-0.5 leading-snug">
              {activeNote || room.subtitle}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#160306]/82 backdrop-blur-md border border-[#DFB977]/35 px-3 py-1.5 text-xs text-[#EBD09B] tabular-nums">
            <Compass className="w-3.5 h-3.5" />
            <span>{displayHeading}°</span>
          </div>
        </div>

        {/* Bottom Control Strip */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <div className="rounded-full bg-[#160306]/82 backdrop-blur-md border border-[#DFB977]/30 px-3.5 py-1.5 text-[11px] text-[#F4E9D8]/80">
            Drag to rotate 360° &middot; Scroll to adjust FOV
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((a) => !a)}
              aria-label={autoRotate ? 'Pause rotation' : 'Auto rotate'}
              className="p-2 rounded-full bg-[#160306]/85 border border-[#DFB977]/35 text-[#EBD09B] hover:bg-[#3D0A12] cursor-pointer"
            >
              {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setFov((f) => Math.max(45, f - 10))}
              aria-label="Zoom in view"
              className="p-2 rounded-full bg-[#160306]/85 border border-[#DFB977]/35 text-[#EBD09B] hover:bg-[#3D0A12] cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFov((f) => Math.min(100, f + 10))}
              aria-label="Zoom out view"
              className="p-2 rounded-full bg-[#160306]/85 border border-[#DFB977]/35 text-[#EBD09B] hover:bg-[#3D0A12] cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setYaw(0);
                setPitch(0);
                setFov(72);
              }}
              aria-label="Reset camera angle"
              className="p-2 rounded-full bg-[#160306]/85 border border-[#DFB977]/35 text-[#EBD09B] hover:bg-[#3D0A12] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="p-2 rounded-full bg-[#160306]/85 border border-[#DFB977]/35 text-[#EBD09B] hover:bg-[#3D0A12] cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

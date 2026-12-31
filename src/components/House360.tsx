import { useEffect, useRef, useState } from 'react';
import { img } from './Showroom';
import { preloadBatch, preloadImage } from '../lib/imagePreloader';

// name, file, hotspot on the top view (% across, % down), starting direction (0-1 across the wide image)
const AREAS = [
  { name: 'Living area', id: 'living', spot: [53, 49], start: 0.36 },
  { name: 'Kitchen', id: 'kitchen', spot: [79, 44], start: 0.4 },
  { name: 'Dining', id: 'dining', spot: [50, 68], start: 0.5 },
  { name: 'Bedroom', id: 'bedroom', spot: [22, 41], start: 0.57 },
  { name: 'Washroom', id: 'washroom', spot: [31, 24], start: 0.28 },
  { name: 'Garden', id: 'garden', spot: [74, 21], start: 0.35 },
  { name: 'Parking', id: 'parking', spot: [39, 17], start: 0.35 },
];

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;varying vec2 v;uniform sampler2D t;uniform float yaw,pitch,tanF,asp,vfov;
void main(){
  vec3 d=normalize(vec3(v.x*tanF*asp,v.y*tanF,1.));
  float c=cos(pitch),s=sin(pitch);
  d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
  float lon=atan(d.x,d.z)+yaw, lat=asin(clamp(d.y,-1.,1.));
  gl_FragColor=texture2D(t,vec2(fract(lon/6.2831853),clamp(.5-lat/vfov,0.,1.)));
}`;

function Pano({ file, start, label }: { file: string; start: number; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  // target values; the picture eases towards them each frame, which keeps movement smooth
  const aim = useRef({ yaw: 0, pitch: 0, fov: 68 });
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const last = useRef<{ x: number; y: number } | null>(null);

  const look = (dx: number, dy: number) => { aim.current.yaw += dx; aim.current.pitch += dy; };
  const zoom = (d: number) => { aim.current.fov = Math.min(80, Math.max(40, aim.current.fov + d)); };

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext('webgl');
    if (!gl) { setState('failed'); return; }
    setState('loading');
    const prog = gl.createProgram()!;
    ([[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const).forEach(([type, src]) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    });
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = { yaw: u('yaw'), pitch: u('pitch'), tanF: u('tanF'), asp: u('asp'), vfov: u('vfov') };
    const cur = { yaw: start * Math.PI * 2, pitch: 0, fov: 68 };
    aim.current = { ...cur };
    let frame = 0;
    let alive = true;
    let prev = performance.now();
    void preloadImage(img(file))
      .then((image) => {
        if (!alive) return;
        // the texture must fit the device limit
        const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
        const c = document.createElement('canvas');
        c.width = Math.min(image.width, max);
        c.height = Math.round((image.height * c.width) / image.width);
        c.getContext('2d')!.drawImage(image, 0, 0, c.width, c.height);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c);
        [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((p) => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        const vfov = (Math.PI * 2 * image.height) / image.width;
        gl.uniform1f(U.vfov, vfov);
        setState('ready');
        const draw = (now: number) => {
          const k = 1 - Math.exp(-(now - prev) / 90);
          prev = now;
          const a = aim.current;
          const limit = Math.max(0, vfov / 2 - (a.fov * Math.PI) / 360);
          a.pitch = Math.min(limit, Math.max(-limit, a.pitch));
          cur.yaw += (a.yaw - cur.yaw) * k;
          cur.pitch += (a.pitch - cur.pitch) * k;
          cur.fov += (a.fov - cur.fov) * k;
          const ratio = Math.min(devicePixelRatio, 2);
          const w = Math.round(el.clientWidth * ratio), h = Math.round(el.clientHeight * ratio);
          if (el.width !== w || el.height !== h) { el.width = w; el.height = h; gl.viewport(0, 0, w, h); }
          gl.uniform1f(U.yaw, cur.yaw);
          gl.uniform1f(U.pitch, cur.pitch);
          gl.uniform1f(U.tanF, Math.tan((cur.fov * Math.PI) / 360));
          gl.uniform1f(U.asp, w / h);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          frame = requestAnimationFrame(draw);
        };
        frame = requestAnimationFrame(draw);
      })
      .catch(() => {
        if (alive) setState('failed');
      });
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) zoom(e.deltaY * 0.4);
      else look(e.deltaX * 0.003, -e.deltaY * 0.002);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => { alive = false; cancelAnimationFrame(frame); el.removeEventListener('wheel', wheel); };
  }, [file, start]);

  const btn = 'rounded-full bg-[#160306]/80 border border-[#DFB977]/50 w-11 h-11 text-lg text-[#FBF6EE]';
  return (
    <div className="relative flex-1 min-h-0">
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label={`${label}, 360 degree view. Move the pointer or use arrow keys to look around.`}
        className="w-full h-full block touch-none cursor-move"
        onPointerDown={(e) => { last.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => {
          // a mouse or trackpad looks around without clicking; touch needs a finger on the screen
          const l = last.current;
          if (l) {
            const s = (aim.current.fov / 68) * (e.pointerType === 'mouse' ? 0.0045 : 0.006);
            look((l.x - e.clientX) * s, (e.clientY - l.y) * s);
          }
          last.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => { if (e.pointerType !== 'mouse') last.current = null; }}
        onPointerLeave={() => { last.current = null; }}
        onPointerCancel={() => { last.current = null; }}
        onKeyDown={(e) => {
          const k: Record<string, [number, number]> = { ArrowLeft: [-0.3, 0], ArrowRight: [0.3, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] };
          if (k[e.key]) { e.preventDefault(); look(...k[e.key]); }
        }}
      />
      {state !== 'ready' && <p className="absolute inset-0 flex items-center justify-center pointer-events-none">{state === 'loading' ? 'Loading view…' : 'This browser cannot show the 360 view.'}</p>}
      <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2">
        <button className={btn} aria-label="Turn left" onClick={() => look(-0.8, 0)}>‹</button>
        <button className={btn} aria-label="Turn right" onClick={() => look(0.8, 0)}>›</button>
        <button className={btn} aria-label="Zoom in" onClick={() => zoom(-10)}>+</button>
        <button className={btn} aria-label="Zoom out" onClick={() => zoom(10)}>−</button>
      </div>
    </div>
  );
}

export function House360() {
  const [area, setArea] = useState<(typeof AREAS)[number] | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  useEffect(() => {
    void preloadBatch(AREAS.map((a) => img(`pano-${a.id}`)), 3);
  }, []);
  const tab = (on: boolean) => `rounded-full border border-[#DFB977]/50 px-4 py-2 text-sm ${on ? 'bg-[#DFB977] text-[#210509]' : 'text-[#F4E9D8]'}`;
  return (
    <section id="view360" className="py-16 px-4 max-w-6xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl mb-2">{area ? area.name : 'Explore the apartment'}</h2>
      <p className="text-sm mb-4">{area ? 'Move your finger on the trackpad or screen to look around.' : 'Select an area to step inside.'}</p>
      <div ref={shell} className="bg-[#1B0408]">
        <div className="flex flex-wrap gap-2 py-3">
          <button className={tab(!area)} onClick={() => setArea(null)}>Top view</button>
          {AREAS.map((a) => <button key={a.id} className={tab(area === a)} onClick={() => setArea(a)}>{a.name}</button>)}
          {area && <button className={tab(false)} onClick={() => { void (document.fullscreenElement ? document.exitFullscreen() : shell.current?.requestFullscreen?.()); }}>Full screen</button>}
        </div>
        {area ? (
          <div className="flex flex-col h-[72vh] rounded-3xl overflow-hidden bg-black">
            <Pano key={area.id} file={`pano-${area.id}`} start={area.start} label={area.name} />
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden">
            <img src={img('apartment')} alt="Apartment seen from above" loading="eager" decoding="async" className="w-full block" />
            {AREAS.map((a) => (
              <button key={a.id} aria-label={`Enter ${a.name}`} onClick={() => setArea(a)} style={{ left: `${a.spot[0]}%`, top: `${a.spot[1]}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2E080F]/90 border-2 border-[#DFB977] text-[#FBF6EE] w-5 h-5 sm:w-auto sm:h-auto sm:px-3 sm:py-1 text-xs">
                <span className="hidden sm:inline">{a.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs mt-2 text-[#F4E9D8]/60">Concept visuals, AI-generated.</p>
    </section>
  );
}

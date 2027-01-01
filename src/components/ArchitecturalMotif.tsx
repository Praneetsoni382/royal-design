import React from 'react';

export type MotifVariant =
  | 'architectural'
  | 'interior'
  | 'residential'
  | 'floor-2d'
  | 'floor-3d'
  | 'elevation'
  | 'commercial'
  | 'farmhouse'
  | 'landscape'
  | 'modern'
  | 'ultra-modern'
  | 'classic'
  | 'traditional'
  | 'kerala'
  | 'kerala-detail'
  | 'apartments'
  | 'hotels'
  | 'plan-2d'
  | 'plan-3d';

interface ArchitecturalMotifProps {
  variant: MotifVariant;
  tone?: 'dark' | 'cream';
  lightingMood?: 'day' | 'dusk' | 'night';
  className?: string;
}

/**
 * Bespoke vector architectural line-art compositions used for neutral studio
 * slots and elevation conceptual studies before real project photos are supplied.
 */
export const ArchitecturalMotif: React.FC<ArchitecturalMotifProps> = ({
  variant,
  tone = 'dark',
  lightingMood = 'dusk',
  className = '',
}) => {
  const strokeMain = tone === 'cream' ? '#FFFFFF' : '#079B91';
  const strokeSub = tone === 'cream' ? '#8C6239' : '#657582';
  const fillSoft =
    tone === 'cream'
      ? 'rgba(79, 16, 26, 0.08)'
      : lightingMood === 'night'
      ? 'rgba(223, 185, 119, 0.24)'
      : lightingMood === 'day'
      ? 'rgba(244, 233, 216, 0.16)'
      : 'rgba(223, 185, 119, 0.14)';

  const bgClass =
    tone === 'cream'
      ? 'bg-gradient-to-br from-[#F7EFE2] via-[#F1E4CF] to-[#E6D3B5]'
      : lightingMood === 'day'
      ? 'bg-gradient-to-br from-[#4D2A24] via-[#3A161A] to-[#24090E]'
      : lightingMood === 'night'
      ? 'bg-gradient-to-br from-[#190307] via-[#120205] to-[#25070D]'
      : 'bg-gradient-to-br from-[#3E0D15] via-[#2B070D] to-[#190408]';

  const windowGlow =
    lightingMood === 'night'
      ? 'rgba(245, 204, 122, 0.55)'
      : lightingMood === 'day'
      ? 'rgba(244, 233, 216, 0.35)'
      : 'rgba(223, 185, 119, 0.28)';

  const renderShape = () => {
    switch (variant) {
      case 'ultra-modern':
      case 'architectural':
        return (
          <g stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <rect x="40" y="138" width="240" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Lower podium */}
            <rect x="64" y="96" width="176" height="42" fill={fillSoft} />
            {/* Cantilevered upper box */}
            <rect x="88" y="54" width="188" height="42" fill={fillSoft} strokeWidth="2.1" />
            {/* Double-height glass bay */}
            <rect x="112" y="64" width="66" height="24" fill={windowGlow} stroke={strokeSub} strokeWidth="1.2" />
            <rect x="188" y="64" width="70" height="24" fill={windowGlow} stroke={strokeSub} strokeWidth="1.2" />
            <rect x="80" y="106" width="58" height="32" fill={windowGlow} stroke={strokeSub} strokeWidth="1.2" />
            <rect x="150" y="106" width="72" height="32" fill={fillSoft} stroke={strokeSub} strokeWidth="1.1" />
            {/* Fin louvers */}
            <line x1="234" y1="96" x2="234" y2="138" stroke={strokeSub} strokeOpacity="0.7" />
            <line x1="242" y1="96" x2="242" y2="138" stroke={strokeSub} strokeOpacity="0.4" />
            {/* Drafting dimension arcs */}
            <path d="M48 64 A70 70 0 0 1 118 28" stroke={strokeSub} strokeOpacity="0.3" strokeDasharray="3 4" fill="none" />
            <circle cx="118" cy="28" r="2.5" fill={strokeMain} />
          </g>
        );

      case 'kerala':
        return (
          <g stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <rect x="36" y="138" width="248" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Lower verandah */}
            <rect x="66" y="98" width="188" height="40" fill={fillSoft} />
            {/* Pillars */}
            {[84, 118, 202, 236].map((x) => (
              <line key={x} x1={x} y1="98" x2={x} y2="138" stroke={strokeSub} strokeWidth="2" />
            ))}
            {/* Entry door */}
            <rect x="142" y="106" width="36" height="32" fill={windowGlow} stroke={strokeSub} />
            {/* Main sloping hipped roof */}
            <polygon points="44,102 160,64 276,102" fill={fillSoft} strokeWidth="2" />
            {/* Tile lines */}
            <line x1="90" y1="90" x2="230" y2="90" stroke={strokeMain} strokeOpacity="0.4" strokeWidth="1" />
            <line x1="120" y1="78" x2="200" y2="78" stroke={strokeMain} strokeOpacity="0.4" strokeWidth="1" />
            {/* Upper Mukhappu gable */}
            <polygon points="122,74 160,34 198,74" fill={fillSoft} strokeWidth="2" />
            <polygon points="134,74 160,46 186,74" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            {/* Ornamental ridge finial */}
            <line x1="160" y1="22" x2="160" y2="34" strokeWidth="2" />
            <circle cx="160" cy="20" r="3" fill={strokeMain} />
            <path d="M52 102 L40 107 M268 102 L280 107" strokeWidth="2" />
          </g>
        );

      case 'classic':
      case 'hotels':
        return (
          <g stroke={strokeMain} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
            <rect x="38" y="138" width="244" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Symmetrical wings */}
            <rect x="58" y="76" width="204" height="62" fill={fillSoft} />
            {/* Cornice band */}
            <rect x="52" y="70" width="216" height="6" fill={strokeMain} fillOpacity="0.28" />
            {/* Pediment center */}
            <polygon points="116,70 160,36 204,70" fill={fillSoft} strokeWidth="2" />
            {/* Columns */}
            {[122, 144, 176, 198].map((x) => (
              <rect key={x} x={x} y="76" width="5" height="62" fill={strokeSub} fillOpacity="0.25" />
            ))}
            {/* Arched openings */}
            {[74, 94, 212, 232].map((x) => (
              <path
                key={x}
                d={`M${x} 118 V96 A7 7 0 0 1 ${x + 14} 96 V118 Z`}
                fill={windowGlow}
                stroke={strokeSub}
                strokeWidth="1.1"
              />
            ))}
            <path d="M150 138 V108 A10 10 0 0 1 170 108 V138 Z" fill={windowGlow} stroke={strokeSub} strokeWidth="1.3" />
          </g>
        );

      case 'traditional':
      case 'farmhouse':
        return (
          <g stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <rect x="36" y="138" width="248" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Low wide house body */}
            <rect x="64" y="92" width="192" height="46" fill={fillSoft} />
            {/* Pitched roof */}
            <polygon points="48,94 160,48 272,94" fill={fillSoft} strokeWidth="2" />
            {/* Dormer / courtyard vent */}
            <rect x="142" y="66" width="36" height="20" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            {/* Sitout columns & windows */}
            {[82, 108, 212, 238].map((x) => (
              <line key={x} x1={x} y1="94" x2={x} y2="138" stroke={strokeSub} strokeWidth="1.8" />
            ))}
            <rect x="128" y="106" width="64" height="32" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            {/* Trees framing farmhouse */}
            <circle cx="48" cy="118" r="10" fill={fillSoft} stroke={strokeSub} strokeOpacity="0.55" strokeWidth="1.1" />
            <line x1="48" y1="128" x2="48" y2="138" stroke={strokeSub} strokeOpacity="0.55" />
            <circle cx="272" cy="118" r="10" fill={fillSoft} stroke={strokeSub} strokeOpacity="0.55" strokeWidth="1.1" />
            <line x1="272" y1="128" x2="272" y2="138" stroke={strokeSub} strokeOpacity="0.55" />
          </g>
        );

      case 'interior':
        return (
          <g stroke={strokeMain} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Perspective room box */}
            <polygon points="46,34 274,34 236,68 84,68" fill={fillSoft} strokeOpacity="0.55" />
            <polygon points="46,142 274,142 236,112 84,112" fill={fillSoft} strokeOpacity="0.55" />
            <line x1="46" y1="34" x2="46" y2="142" strokeOpacity="0.6" />
            <line x1="274" y1="34" x2="274" y2="142" strokeOpacity="0.6" />
            <rect x="84" y="68" width="152" height="44" fill={fillSoft} />
            {/* Arched mirror / niche */}
            <path d="M138 112 V82 A22 22 0 0 1 182 82 V112" fill={windowGlow} stroke={strokeSub} strokeWidth="1.3" />
            {/* Pendant light */}
            <line x1="160" y1="34" x2="160" y2="54" stroke={strokeMain} strokeWidth="1.3" />
            <ellipse cx="160" cy="57" rx="14" ry="4" fill={windowGlow} stroke={strokeMain} />
            {/* Sofa silhouette */}
            <rect x="116" y="114" width="88" height="16" rx="3" fill={strokeSub} fillOpacity="0.22" stroke={strokeSub} />
            <rect x="110" y="118" width="100" height="12" rx="2" fill="none" stroke={strokeMain} />
          </g>
        );

      case 'kerala-detail':
        return (
          <g stroke={strokeMain} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
            <rect x="44" y="138" width="232" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Sloped deep eave fascia */}
            <polygon points="36,68 160,30 284,68" fill={fillSoft} strokeWidth="2" />
            <line x1="60" y1="68" x2="260" y2="68" stroke={strokeSub} strokeWidth="1.4" />
            {/* Carved sit-out pillars */}
            {[78, 122, 198, 242].map((x) => (
              <g key={x}>
                <rect x={x - 4} y="68" width="8" height="70" fill={fillSoft} stroke={strokeSub} strokeWidth="1.2" />
                <rect x={x - 7} y="128" width="14" height="10" fill={strokeMain} fillOpacity="0.25" />
                <rect x={x - 7} y="68" width="14" height="7" fill={strokeMain} fillOpacity="0.25" />
              </g>
            ))}
            {/* Charupadi wooden railing */}
            <line x1="78" y1="112" x2="242" y2="112" stroke={strokeMain} strokeWidth="1.6" />
            <line x1="78" y1="120" x2="242" y2="120" stroke={strokeSub} strokeOpacity="0.6" strokeWidth="1.1" />
            {/* Double timber doorway */}
            <rect x="138" y="80" width="44" height="58" fill={windowGlow} stroke={strokeSub} strokeWidth="1.3" />
            <line x1="160" y1="80" x2="160" y2="138" stroke={strokeMain} strokeWidth="1.2" />
          </g>
        );

      case 'elevation':
        return (
          <g stroke={strokeMain} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
            {/* Datum level guides */}
            <line x1="34" y1="138" x2="286" y2="138" stroke={strokeMain} strokeWidth="1.8" />
            <line x1="38" y1="92" x2="282" y2="92" stroke={strokeSub} strokeOpacity="0.32" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="38" y1="48" x2="282" y2="48" stroke={strokeSub} strokeOpacity="0.32" strokeDasharray="3 3" strokeWidth="1" />
            {/* Stepped facade frame */}
            <rect x="74" y="48" width="172" height="90" fill={fillSoft} strokeWidth="2" />
            {/* Center feature vertical fin tower */}
            <rect x="136" y="34" width="48" height="104" fill={windowGlow} stroke={strokeMain} strokeWidth="2" />
            {/* Balcony overhangs */}
            <rect x="82" y="86" width="54" height="6" fill={strokeMain} fillOpacity="0.45" />
            <rect x="184" y="86" width="54" height="6" fill={strokeMain} fillOpacity="0.45" />
            {/* Window bays */}
            <rect x="88" y="58" width="38" height="24" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            <rect x="194" y="58" width="38" height="24" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            <rect x="88" y="100" width="38" height="28" fill={fillSoft} stroke={strokeSub} strokeWidth="1.1" />
            <rect x="194" y="100" width="38" height="28" fill={fillSoft} stroke={strokeSub} strokeWidth="1.1" />
            {/* Elevation markers */}
            <text x="24" y="140" fill={strokeSub} fontSize="6.5" stroke="none">GL</text>
            <text x="22" y="94" fill={strokeSub} fontSize="6.5" stroke="none">FFL</text>
            <text x="24" y="50" fill={strokeSub} fontSize="6.5" stroke="none">RL</text>
          </g>
        );

      case 'floor-2d':
      case 'plan-2d':
        return (
          <g stroke={strokeMain} strokeWidth="1.5" strokeLinejoin="miter">
            <rect x="64" y="34" width="192" height="114" fill={fillSoft} strokeWidth="2.2" />
            <line x1="150" y1="34" x2="150" y2="148" />
            <line x1="64" y1="90" x2="256" y2="90" />
            <line x1="204" y1="34" x2="204" y2="90" strokeOpacity="0.7" />
            {/* Door swing arcs */}
            <path d="M150 64 A18 18 0 0 1 168 46" fill="none" stroke={strokeSub} strokeWidth="1.1" strokeDasharray="2 2" />
            <path d="M126 90 A20 20 0 0 0 106 110" fill="none" stroke={strokeSub} strokeWidth="1.1" strokeDasharray="2 2" />
            {/* Stair lines */}
            {[0, 6, 12, 18, 24].map((o) => (
              <line key={o} x1={214 + o} y1="96" x2={214 + o} y2="136" stroke={strokeSub} strokeWidth="1" />
            ))}
            {/* Dimension markers (clean linework, no text colliding with top badge) */}
            <line x1="64" y1="22" x2="256" y2="22" stroke={strokeSub} strokeOpacity="0.55" strokeWidth="1" />
            <line x1="64" y1="17" x2="64" y2="27" stroke={strokeSub} strokeOpacity="0.55" strokeWidth="1" />
            <line x1="256" y1="17" x2="256" y2="27" stroke={strokeSub} strokeOpacity="0.55" strokeWidth="1" />
            <line x1="150" y1="18" x2="150" y2="26" stroke={strokeSub} strokeOpacity="0.4" strokeWidth="0.9" />
          </g>
        );

      case 'floor-3d':
      case 'plan-3d':
        return (
          <g stroke={strokeMain} strokeWidth="1.5" strokeLinejoin="round">
            {/* Isometric base slab */}
            <polygon points="160,148 56,102 160,56 264,102" fill={fillSoft} strokeWidth="1.8" />
            {/* Left wall extrusion */}
            <polygon points="56,102 56,74 160,28 160,56" fill={fillSoft} stroke={strokeSub} strokeOpacity="0.7" />
            {/* Right wall extrusion */}
            <polygon points="160,56 160,28 264,74 264,102" fill={windowGlow} stroke={strokeMain} />
            {/* Inner cutaway partition */}
            <polygon points="108,125 108,98 160,74 160,101" fill={fillSoft} stroke={strokeMain} />
            <polygon points="160,101 160,74 212,98 212,125" fill={fillSoft} stroke={strokeSub} strokeOpacity="0.8" />
            <line x1="160" y1="101" x2="160" y2="148" stroke={strokeSub} strokeDasharray="3 3" strokeOpacity="0.6" />
          </g>
        );

      case 'commercial':
      case 'apartments':
        return (
          <g stroke={strokeMain} strokeWidth="1.6" strokeLinejoin="round">
            <rect x="40" y="138" width="240" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Tall main volume */}
            <rect x="78" y="34" width="112" height="104" fill={fillSoft} strokeWidth="2" />
            {/* Side stepped volume */}
            <rect x="190" y="64" width="54" height="74" fill={fillSoft} strokeWidth="1.6" />
            {/* Horizontal slab bands & glass */}
            {[48, 70, 92, 114].map((y) => (
              <g key={y}>
                <line x1="78" y1={y} x2="190" y2={y} stroke={strokeMain} strokeOpacity="0.75" />
                <rect x="88" y={y + 5} width="26" height="12" fill={windowGlow} stroke={strokeSub} strokeWidth="0.9" />
                <rect x="122" y={y + 5} width="26" height="12" fill={windowGlow} stroke={strokeSub} strokeWidth="0.9" />
                <rect x="156" y={y + 5} width="26" height="12" fill={fillSoft} stroke={strokeSub} strokeWidth="0.9" />
              </g>
            ))}
            {[78, 100, 120].map((y) => (
              <rect key={y} x="200" y={y} width="34" height="11" fill={windowGlow} stroke={strokeSub} strokeWidth="0.9" />
            ))}
          </g>
        );

      case 'landscape':
        return (
          <g stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {/* Horizon path curves */}
            <path d="M36 128 Q120 96 284 118" fill="none" strokeOpacity="0.65" />
            <path d="M110 148 Q160 118 176 96" fill="none" stroke={strokeSub} strokeWidth="2" />
            <path d="M150 148 Q180 120 188 96" fill="none" stroke={strokeSub} strokeWidth="2" />
            {/* Reflecting pool */}
            <ellipse cx="106" cy="128" rx="34" ry="9" fill={windowGlow} stroke={strokeMain} />
            {/* Pavilion */}
            <polygon points="164,84 206,62 248,84" fill={fillSoft} />
            <rect x="174" y="84" width="64" height="24" fill={fillSoft} stroke={strokeSub} strokeWidth="1.1" />
            {/* Stylized trees */}
            <circle cx="86" cy="78" r="22" fill={fillSoft} />
            <circle cx="66" cy="86" r="14" fill={fillSoft} strokeOpacity="0.65" />
            <line x1="86" y1="100" x2="86" y2="118" stroke={strokeSub} />
            <circle cx="256" cy="96" r="16" fill={fillSoft} strokeOpacity="0.7" />
            <line x1="256" y1="112" x2="256" y2="122" stroke={strokeSub} />
          </g>
        );

      case 'modern':
      case 'residential':
      default:
        return (
          <g stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <rect x="38" y="138" width="244" height="4" fill={strokeMain} fillOpacity="0.3" stroke="none" />
            {/* Ground mass */}
            <rect x="64" y="92" width="192" height="46" fill={fillSoft} />
            {/* Upper offset mass */}
            <rect x="108" y="48" width="142" height="44" fill={fillSoft} strokeWidth="2" />
            {/* Pergola fins */}
            {[74, 84, 94, 104].map((x) => (
              <line key={x} x1={x} y1="68" x2={x} y2="92" stroke={strokeSub} strokeOpacity="0.55" strokeWidth="1.2" />
            ))}
            <line x1="66" y1="68" x2="108" y2="68" stroke={strokeMain} strokeWidth="2" />
            {/* Glazed openings */}
            <rect x="122" y="58" width="58" height="24" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            <rect x="192" y="58" width="44" height="24" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            <rect x="82" y="102" width="66" height="36" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            <rect x="168" y="102" width="72" height="26" fill={windowGlow} stroke={strokeSub} strokeWidth="1.1" />
            {/* Subtle compass arc */}
            <path d="M56 138 A106 106 0 0 1 160 32" fill="none" stroke={strokeSub} strokeOpacity="0.22" strokeDasharray="3 4" />
          </g>
        );
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden flex items-center justify-center ${bgClass} ${className}`}>
      {/* Subtle architectural drafting grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            tone === 'cream'
              ? 'linear-gradient(rgba(79,16,26,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(79,16,26,0.06) 1px, transparent 1px)'
              : 'linear-gradient(rgba(223,185,119,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(223,185,119,0.07) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Soft warm corner radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            tone === 'cream'
              ? 'radial-gradient(circle at 78% 22%, rgba(223,185,119,0.22), transparent 55%)'
              : lightingMood === 'night'
              ? 'radial-gradient(circle at 50% 62%, rgba(223,185,119,0.16), transparent 60%)'
              : 'radial-gradient(circle at 70% 25%, rgba(223,185,119,0.18), transparent 58%)',
        }}
      />
      <svg
        viewBox="0 0 320 170"
        className="relative z-10 w-full h-full max-h-[92%] max-w-[92%]"
        role="img"
        aria-label={`Conceptual architectural line illustration for ${variant}`}
      >
        {renderShape()}
      </svg>
    </div>
  );
};

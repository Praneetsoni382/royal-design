/**
 * ROYAL HOUSE DESIGN — Digital Showroom Assets & Categories Configuration
 *
 * HOW TO ADD YOUR ACTUAL PROJECT IMAGES, PDFs & 360° PANORAMAS:
 * 1. Place image files inside `public/portfolio/...` (e.g. `public/portfolio/modern-villa-01.jpg`)
 *    and PDF files inside `public/plans/...`.
 * 2. Update the matching slot's `imageUrl`, `pdfUrl`, `verifiedAreaSqFt`, or add new items below.
 * 3. Keep `isPlaceholder: false` ONLY on genuine studio photography/drawings.
 *
 * Zero fabricated project histories, dimensions, or approval claims are seeded by default.
 */

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Modern',
  'Ultra Modern',
  'Classic',
  'Traditional',
  'Kerala Pattern',
  'Residential',
  'Apartments',
  'Commercial',
  'Hotels',
  'Farmhouses',
  'Landscape',
  'Interior',
  '2D Plans',
  '3D Plans',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioCategoryGroup {
  label: string;
  items: Exclude<PortfolioCategory, 'All'>[];
}

export const PORTFOLIO_CATEGORY_GROUPS: PortfolioCategoryGroup[] = [
  {
    label: 'Architectural Style',
    items: ['Modern', 'Ultra Modern', 'Classic', 'Traditional', 'Kerala Pattern'],
  },
  {
    label: 'Property Typology',
    items: ['Residential', 'Apartments', 'Commercial', 'Hotels', 'Farmhouses'],
  },
  {
    label: 'Discipline & Drawings',
    items: ['Landscape', 'Interior', '2D Plans', '3D Plans'],
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  categories: Exclude<PortfolioCategory, 'All'>[];
  groupId: string;
  groupLabel: string;
  /** Aspect ratio hint for balanced masonry presentation */
  aspect: 'tall' | 'wide' | 'square' | 'landscape';
  /** Relative URL under /public or https URL. Leave null until real project photo is added. */
  imageUrl: string | null;
  altText: string;
  /** Honest description without fabricated location, client, cost, or area claims. */
  summary: string;
  /** True while slot awaits real studio imagery */
  isPlaceholder: boolean;
  /** Optional style key for custom architectural drafting motif when imageUrl is null */
  motifKey:
    | 'modern'
    | 'ultra-modern'
    | 'classic'
    | 'traditional'
    | 'kerala'
    | 'kerala-detail'
    | 'residential'
    | 'apartments'
    | 'commercial'
    | 'hotels'
    | 'farmhouse'
    | 'landscape'
    | 'interior'
    | 'plan-2d'
    | 'plan-3d';
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'slot-modern-01',
    title: 'Modern Residence — Facade Study Slot',
    categories: ['Modern', 'Residential'],
    groupId: 'grp-modern',
    groupLabel: 'Modern Residential Collection',
    aspect: 'landscape',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting modern residence photography',
    summary: 'Prepared gallery slot for clean horizontal planes, shaded cantilevers, and balanced glazing photography.',
    isPlaceholder: true,
    motifKey: 'modern',
  },
  {
    id: 'slot-modern-02',
    title: 'Modern Residence — Courtyard Angle Slot',
    categories: ['Modern', 'Residential', 'Landscape'],
    groupId: 'grp-modern',
    groupLabel: 'Modern Residential Collection',
    aspect: 'square',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting modern courtyard photography',
    summary: 'Grouped companion slot ready for secondary courtyard, entry, or terrace views of the same design series.',
    isPlaceholder: true,
    motifKey: 'landscape',
  },
  {
    id: 'slot-ultra-01',
    title: 'Ultra Modern Villa — Exterior Slot',
    categories: ['Ultra Modern', 'Residential'],
    groupId: 'grp-ultra',
    groupLabel: 'Ultra Modern Collection',
    aspect: 'tall',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting ultra modern villa photography',
    summary: 'Dedicated slot for bold sculptural cantilevers, double-height glass bays, and minimalist lighting studies.',
    isPlaceholder: true,
    motifKey: 'ultra-modern',
  },
  {
    id: 'slot-classic-01',
    title: 'Classic Elevation — Symmetrical Study Slot',
    categories: ['Classic', 'Residential'],
    groupId: 'grp-classic',
    groupLabel: 'Classic Architecture Collection',
    aspect: 'wide',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting classic elevation imagery',
    summary: 'Slot reserved for cornice profiles, balanced arches, pilasters, and warm stone-toned classical facades.',
    isPlaceholder: true,
    motifKey: 'classic',
  },
  {
    id: 'slot-traditional-01',
    title: 'Traditional Residence — Heritage Motif Slot',
    categories: ['Traditional', 'Residential'],
    groupId: 'grp-traditional',
    groupLabel: 'Traditional Architecture Collection',
    aspect: 'landscape',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting traditional residence photography',
    summary: 'Reserved for sloped roofs, carved timber accents, shaded sit-outs, and courtyard-oriented home designs.',
    isPlaceholder: true,
    motifKey: 'traditional',
  },
  {
    id: 'slot-kerala-01',
    title: 'Kerala Pattern Home — Pitched Roof Slot',
    categories: ['Kerala Pattern', 'Traditional', 'Residential'],
    groupId: 'grp-kerala',
    groupLabel: 'Kerala Pattern Collection',
    aspect: 'landscape',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting Kerala pattern house photography',
    summary: 'Showcase slot for multi-tier clay-tile gable roofs, deep rain-shielding verandahs, and natural wood detailing.',
    isPlaceholder: true,
    motifKey: 'kerala',
  },
  {
    id: 'slot-kerala-02',
    title: 'Kerala Pattern — Verandah & Detail Slot',
    categories: ['Kerala Pattern', 'Interior'],
    groupId: 'grp-kerala',
    groupLabel: 'Kerala Pattern Collection',
    aspect: 'square',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting Kerala verandah detail imagery',
    summary: 'Companion gallery slot for sit-out pillar rhythms, courtyard daylighting, and timber ceiling joinery.',
    isPlaceholder: true,
    motifKey: 'kerala-detail',
  },
  {
    id: 'slot-apartments-01',
    title: 'Apartments — Multi-Unit Facade Slot',
    categories: ['Apartments', 'Modern', 'Commercial'],
    groupId: 'grp-multi',
    groupLabel: 'Multi-Unit & Hospitality',
    aspect: 'tall',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting apartment building photography',
    summary: 'Reserved for residential apartment blocks, balcony rhythm studies, and street elevation compositions.',
    isPlaceholder: true,
    motifKey: 'apartments',
  },
  {
    id: 'slot-commercial-01',
    title: 'Commercial Building — Frontage Slot',
    categories: ['Commercial', 'Ultra Modern'],
    groupId: 'grp-commercial',
    groupLabel: 'Commercial Spaces Collection',
    aspect: 'wide',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting commercial building imagery',
    summary: 'Ready for office complexes, retail showrooms, and mixed-use commercial facade visuals.',
    isPlaceholder: true,
    motifKey: 'commercial',
  },
  {
    id: 'slot-hotels-01',
    title: 'Hotel & Hospitality — Arrival Slot',
    categories: ['Hotels', 'Commercial', 'Classic'],
    groupId: 'grp-multi',
    groupLabel: 'Multi-Unit & Hospitality',
    aspect: 'landscape',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting hotel design photography',
    summary: 'Gallery slot prepared for boutique hotel exteriors, drop-off canopies, and welcoming lobby architecture.',
    isPlaceholder: true,
    motifKey: 'hotels',
  },
  {
    id: 'slot-farmhouse-01',
    title: 'Farmhouse Retreat — Grounds View Slot',
    categories: ['Farmhouses', 'Landscape', 'Traditional'],
    groupId: 'grp-farmhouse',
    groupLabel: 'Farmhouse & Landscape',
    aspect: 'landscape',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting farmhouse design imagery',
    summary: 'Prepared for serene low-rise farmhouse layouts, deep outdoor decks, and garden-facing living pavilions.',
    isPlaceholder: true,
    motifKey: 'farmhouse',
  },
  {
    id: 'slot-interior-01',
    title: 'Interior Salon — Living Space Slot',
    categories: ['Interior', 'Classic', 'Modern'],
    groupId: 'grp-interior',
    groupLabel: 'Interior Architecture Series',
    aspect: 'tall',
    imageUrl: null,
    altText: 'Placeholder architectural plate awaiting interior living room photography',
    summary: 'Slot for living room finishes, ceiling lighting choreography, drapery compositions, and bespoke seating.',
    isPlaceholder: true,
    motifKey: 'interior',
  },
  {
    id: 'slot-2d-01',
    title: '2D Architectural Layout — Sheet Slot',
    categories: ['2D Plans', 'Residential'],
    groupId: 'grp-plans',
    groupLabel: 'Floor Plan Documentation',
    aspect: 'square',
    imageUrl: null,
    altText: 'Placeholder drafting sheet awaiting verified 2D floor plan image',
    summary: 'Reserved for finalized 2D residential or commercial floor plan sheets with verified labels.',
    isPlaceholder: true,
    motifKey: 'plan-2d',
  },
  {
    id: 'slot-3d-01',
    title: '3D Cutaway Floor Plan — Render Slot',
    categories: ['3D Plans', 'Residential', 'Interior'],
    groupId: 'grp-plans',
    groupLabel: 'Floor Plan Documentation',
    aspect: 'wide',
    imageUrl: null,
    altText: 'Placeholder drafting view awaiting verified 3D cutaway floor plan render',
    summary: 'Reserved for isometric 3D floor visualizations showing room adjacency, clearances, and flooring zones.',
    isPlaceholder: true,
    motifKey: 'plan-3d',
  },
];

export type ElevationStyleKey =
  | 'Modern'
  | 'Ultra Modern'
  | 'Classic'
  | 'Traditional'
  | 'Kerala Pattern';

export interface ElevationCategorySpec {
  style: ElevationStyleKey;
  tagline: string;
  description: string;
  keyElements: string[];
  materialDirection: string[];
  imageUrl: string | null;
  motifKey: 'modern' | 'ultra-modern' | 'classic' | 'traditional' | 'kerala';
}

export const ELEVATION_CATEGORIES: ElevationCategorySpec[] = [
  {
    style: 'Modern',
    tagline: 'Clean lines, balanced proportions & calm warmth.',
    description:
      'Defined by rectilinear geometry, functional shading slabs, generous corner glazing, and disciplined contrast between warm plaster, natural timber, and matte dark metal.',
    keyElements: [
      'Flat or subtly stepped roof parapets',
      'Deep horizontal sun-shading bands',
      'Large recessed glazing with slender frames',
      'Layered indirect facade illumination',
    ],
    materialDirection: ['Smooth lime plaster', 'Warm cedar / teak accents', 'Matte charcoal aluminium', 'Honed limestone'],
    imageUrl: null,
    motifKey: 'modern',
  },
  {
    style: 'Ultra Modern',
    tagline: 'Sculptural cantilevers, double-height glass & bold poise.',
    description:
      'Pushes architectural composition with dramatic overhanging volumes, floating stair lanterns, seamless corner glass, and crisp architectural lighting after dusk.',
    keyElements: [
      'Floating cantilevered upper volumes',
      'Double-height feature entry frames',
      'Minimalist parapet & concealed drainage',
      'Integrated linear LED grazing channels',
    ],
    materialDirection: ['Large-format sintered stone', 'Architectural concrete', 'Dark bronze cladding', 'Low-iron clear glass'],
    imageUrl: null,
    motifKey: 'ultra-modern',
  },
  {
    style: 'Classic',
    tagline: 'Timeless symmetry, tailored arches & enduring elegance.',
    description:
      'Draws from classical proportion—featuring composed symmetrical bays, sculpted cornices, refined mouldings, wrought-metal balustrades, and dignified entrance porticos.',
    keyElements: [
      'Balanced axial symmetry & central foyer bay',
      'Stepped cornice mouldings & pilasters',
      'Proportioned arched or mullioned openings',
      'Warm ornamental wall sconces',
    ],
    materialDirection: ['Carved sandstone / travertine', 'Cream stucco finish', 'Antique brass hardware', 'Wrought iron railings'],
    imageUrl: null,
    motifKey: 'classic',
  },
  {
    style: 'Traditional',
    tagline: 'Grounded warmth, shaded verandas & crafted detail.',
    description:
      'Celebrates cultural heritage and climate comfort through pitched roofs, deep sit-outs, courtyard framing, ornamental jaali screens, and natural tactile materials.',
    keyElements: [
      'Sloped roof profiles with generous overhangs',
      'Welcoming entrance plinth & verandah seating',
      'Artisanal perforated screens for ventilation',
      'Warm brass & lantern-inspired exterior light',
    ],
    materialDirection: ['Laterite / textured stone', 'Seasoned hardwood joinery', 'Clay roof tiles', 'Lime-washed warm walls'],
    imageUrl: null,
    motifKey: 'traditional',
  },
  {
    style: 'Kerala Pattern',
    tagline: 'Multi-tier sloping roofs, rain-friendly overhangs & serene craft.',
    description:
      'Inspired by coastal and tropical sensibility—combining layered Mangalore-tile gable roofs, deep monsoon-shielding eaves, carved timber brackets, and courtyard cross-breezes.',
    keyElements: [
      'Interlocking pitched gable & hip roof planes',
      'Extended eaves shielding walls from monsoon rain',
      'Elevated charupadi / timber verandah seating',
      'Courtyard-aligned roof openings for daylight',
    ],
    materialDirection: ['Terracotta clay roof tiles', 'Polished dark timber', 'Ivory plaster walls', 'Exposed stone plinths'],
    imageUrl: null,
    motifKey: 'kerala',
  },
];

export type FloorLevelFilter = 'All Floors' | 'Ground Floor' | 'First Floor' | 'Second Floor' | 'Terrace / Roof';

export interface FloorPlanSlot {
  id: string;
  title: string;
  floorLevel: Exclude<FloorLevelFilter, 'All Floors'>;
  /** Keep null until a verified real floor plan area exists. Filters activate ONLY when non-null values exist. */
  verifiedAreaSqFt: number | null;
  statusLabel: string;
  approvalNotice: string;
  description: string;
  /** Preview raster image if provided later (e.g. /plans/ground-plan.png) */
  imageUrl: string | null;
  /** Public downloadable PDF if provided. Defaults to our honest blank conceptual template sheet. */
  pdfUrl: string | null;
  isSampleTemplate: boolean;
  /** Readable zone placeholders (never fake dimensions!) */
  zoneLabels: string[];
}

export const FLOOR_PLAN_SLOTS: FloorPlanSlot[] = [
  {
    id: 'plan-ground-template',
    title: 'Ground Floor — Blank Conceptual Layout Template',
    floorLevel: 'Ground Floor',
    verifiedAreaSqFt: null,
    statusLabel: 'Blank Sample Template',
    approvalNotice: 'Illustrative template only — not to scale and not municipality-approved.',
    description:
      'Demonstrates the interactive zoom, pan, blueprint toggle, PDF viewer, and download workflow. Replace with your verified Ground Floor drawing and PDF in src/config/assetsConfig.ts.',
    imageUrl: null,
    pdfUrl: '/samples/royal-house-design-blank-template.pdf',
    isSampleTemplate: true,
    zoneLabels: ['Entry Foyer (TBD)', 'Living Salon (TBD)', 'Dining & Kitchen (TBD)', 'Stair Core (TBD)'],
  },
  {
    id: 'plan-first-template',
    title: 'First Floor — Blank Conceptual Layout Template',
    floorLevel: 'First Floor',
    verifiedAreaSqFt: null,
    statusLabel: 'Ready for Studio Drawing',
    approvalNotice: 'Illustrative template only — dimensions and approvals are pending actual studio data.',
    description:
      'Placeholder slot ready to showcase your First Floor bedroom zoning, family lounge, balconies, and stair arrival once verified drawings are added.',
    imageUrl: null,
    pdfUrl: '/samples/royal-house-design-blank-template.pdf',
    isSampleTemplate: true,
    zoneLabels: ['Family Lounge (TBD)', 'Suite Zone A (TBD)', 'Suite Zone B (TBD)', 'Balcony Band (TBD)'],
  },
  {
    id: 'plan-second-template',
    title: 'Second Floor — Ready for Studio Drawing',
    floorLevel: 'Second Floor',
    verifiedAreaSqFt: null,
    statusLabel: 'Awaiting Asset Upload',
    approvalNotice: 'No fabricated dimensions. Populate imageUrl, pdfUrl, and verifiedAreaSqFt when ready.',
    description:
      'Reserved sheet for upper-level suite layouts, multi-unit residential floors, or studio/home-office levels.',
    imageUrl: null,
    pdfUrl: null,
    isSampleTemplate: true,
    zoneLabels: ['Upper Zone A (TBD)', 'Utility Core (TBD)', 'Open Deck (TBD)'],
  },
  {
    id: 'plan-terrace-template',
    title: 'Terrace / Roof Plan — Ready for Studio Drawing',
    floorLevel: 'Terrace / Roof',
    verifiedAreaSqFt: null,
    statusLabel: 'Awaiting Asset Upload',
    approvalNotice: 'No fabricated dimensions. Populate once verified roof drainage and terrace drawings exist.',
    description:
      'Reserved sheet for roof slope planning, overhead tank positioning, solar-ready zones, and landscaped terrace seating.',
    imageUrl: null,
    pdfUrl: null,
    isSampleTemplate: true,
    zoneLabels: ['Access Headroom (TBD)', 'Open Terrace (TBD)', 'Services Zone (TBD)'],
  },
];

export interface PanoramaHotspot {
  id: string;
  label: string;
  /** Azimuth in degrees (-180..180) */
  yaw: number;
  /** Elevation in degrees (-60..60) */
  pitch: number;
  targetRoomId?: string;
  note: string;
}

export interface Panorama360Slot {
  id: string;
  roomLabel: string;
  subtitle: string;
  /** Supply a 2:1 equirectangular image URL when ready (e.g. "/360/living-hall.jpg"). */
  imageUrl: string | null;
  hotspots: PanoramaHotspot[];
}

export const PANORAMA_360_SLOTS: Panorama360Slot[] = [
  {
    id: 'room-foyer',
    roomLabel: 'Entry Foyer',
    subtitle: 'Arrival volume preview shell — drop a 2:1 equirectangular image to activate photo view.',
    imageUrl: null,
    hotspots: [
      { id: 'hs-living', label: 'Towards Living Hall', yaw: 35, pitch: -4, targetRoomId: 'room-living', note: 'Primary axial sightline' },
      { id: 'hs-courtyard', label: 'Courtyard Axis', yaw: -65, pitch: -2, targetRoomId: 'room-courtyard', note: 'Daylight framing point' },
    ],
  },
  {
    id: 'room-living',
    roomLabel: 'Living Salon',
    subtitle: 'Main gathering space preview shell — ready for your interior panoramic render.',
    imageUrl: null,
    hotspots: [
      { id: 'hs-foyer-back', label: 'Back to Foyer', yaw: -145, pitch: -4, targetRoomId: 'room-foyer', note: 'Entrance axis' },
      { id: 'hs-suite', label: 'Private Suite Wing', yaw: 85, pitch: -3, targetRoomId: 'room-suite', note: 'Circulation transition' },
    ],
  },
  {
    id: 'room-suite',
    roomLabel: 'Master Suite',
    subtitle: 'Private suite orientation shell — inspect framing, openings, and ceiling height rhythm.',
    imageUrl: null,
    hotspots: [
      { id: 'hs-living-back', label: 'To Living Salon', yaw: -95, pitch: -3, targetRoomId: 'room-living', note: 'Main lounge link' },
    ],
  },
  {
    id: 'room-courtyard',
    roomLabel: 'Courtyard / Deck',
    subtitle: 'Outdoor-indoor threshold shell — ready for 360° landscape or verandah renders.',
    imageUrl: null,
    hotspots: [
      { id: 'hs-foyer-in', label: 'Enter Foyer', yaw: 115, pitch: -2, targetRoomId: 'room-foyer', note: 'Covered verandah entry' },
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  details: string;
  youShare: string[];
  outcome: string[];
}

export const DESIGN_PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    shortLabel: 'Discover Your Needs',
    summary: 'We begin by listening to your lifestyle, plot context, priorities, and design sensibilities.',
    details:
      'Every meaningful home or commercial space starts with clarity around who uses it, how light moves across the site, and what matters most over the years ahead.',
    youShare: ['Plot or property details (if available)', 'Household or operational requirements', 'Preferred architectural style direction'],
    outcome: ['Structured design brief', 'Initial scope alignment', 'Key opportunity checklist'],
  },
  {
    number: '02',
    title: 'Conceptualise',
    shortLabel: 'Concept Your Ideas',
    summary: 'Translating your brief into spatial zoning concepts, massing ideas, and mood direction.',
    details:
      'We explore functional adjacencies, privacy transitions, entry sequences, and architectural style language before committing to detailed drafting.',
    youShare: ['Feedback on zoning flow', 'Reference preferences or dislikes', 'Priority ranking across spaces'],
    outcome: ['Concept layout options', 'Initial facade & mood direction', 'Clear path into planning'],
  },
  {
    number: '03',
    title: 'Plan',
    shortLabel: 'Plan The Details',
    summary: 'Refining readable 2D floor plans, room clearances, openings, and floor-to-floor coordination.',
    details:
      'Circulation, natural ventilation, daylight access, stair placement, and practical storage are balanced carefully across every level.',
    youShare: ['Confirm room priorities', 'Review furniture & usage needs', 'Sign off on preferred plan option'],
    outcome: ['Coordinated 2D floor planning set', 'Readable labelled room layouts', 'Foundation for 3D modelling'],
  },
  {
    number: '04',
    title: 'Visualise',
    shortLabel: 'Visualise The Design',
    summary: 'Bringing layouts to life through 3D floor previews, facade elevations, and interior mood views.',
    details:
      'Seeing proportion, roof silhouettes, surface textures, and lighting tones in 3D builds genuine confidence prior to final detailing.',
    youShare: ['Comments on materials & colours', 'Day vs. evening lighting preferences', 'Elevation character feedback'],
    outcome: ['3D elevation & spatial previews', 'Interior palette alignment', 'Clear visual direction'],
  },
  {
    number: '05',
    title: 'Refine',
    shortLabel: 'Refine Together',
    summary: 'Thoughtful collaborative polishing of finishes, alignment, and presentation documentation.',
    details:
      'We resolve final adjustments calmly and systematically so your chosen design direction is coherent, clear, and ready for the next stage with your chosen consultants.',
    youShare: ['Final review notes', 'Preferred handover format', 'Next-step coordination needs'],
    outcome: ['Refined final design presentation', 'Organized PDF/drawing reference set', 'Clear transition to engineering & execution'],
  },
];

export interface StudioBenefit {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'sparkles' | 'ruler' | 'layers' | 'sun' | 'shield';
}

export const STUDIO_BENEFITS: StudioBenefit[] = [
  {
    id: 'client-centred',
    title: 'Client-Centred Approach',
    description: 'Every layout and elevation starts with how you actually live, work, and welcome guests—never generic templates.',
    icon: 'compass',
  },
  {
    id: 'creative-thinking',
    title: 'Thoughtful Design Language',
    description: 'Balanced composition across Modern, Ultra Modern, Classic, Traditional, and Kerala Pattern vocabularies.',
    icon: 'sparkles',
  },
  {
    id: 'attention-detail',
    title: 'Disciplined Detailing',
    description: 'From clear circulation paths and daylight openings to facade proportions and warm interior palettes.',
    icon: 'ruler',
  },
  {
    id: 'transparent-process',
    title: 'Structured Five-Step Process',
    description: 'Predictable milestones from Discovery to Refinement so decisions feel informed, calm, and unhurried.',
    icon: 'layers',
  },
  {
    id: 'climate-context',
    title: 'Climate & Light Awareness',
    description: 'Planning mindful of natural ventilation, sun shading, overhangs, and outdoor-indoor transitions.',
    icon: 'sun',
  },
  {
    id: 'honest-documentation',
    title: 'Clear, Honest Communication',
    description: 'No inflated promises, fake numbers, or unverified claims—just straightforward architectural guidance.',
    icon: 'shield',
  },
];

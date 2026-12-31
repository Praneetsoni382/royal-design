/**
 * ROYAL HOUSE DESIGN — Services Configuration
 * Defines all 9 core architectural & design service categories and maps each
 * to its dedicated gallery route and portfolio filter tags.
 */

export type ServiceMotif =
  | 'architectural'
  | 'interior'
  | 'residential'
  | 'floor-2d'
  | 'floor-3d'
  | 'elevation'
  | 'commercial'
  | 'farmhouse'
  | 'landscape';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  motif: ServiceMotif;
  relatedPortfolioFilter: string;
  deliverables: string[];
  idealFor: string;
  galleryRoute: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'architectural-design',
    title: 'Architectural Design',
    shortTitle: 'Architectural Design',
    summary: 'Thoughtful spatial planning and timeless building forms shaped around your site, climate, and vision.',
    overview:
      'From initial massing studies to coordinated drawing packages, our architectural design approach balances proportion, natural light, ventilation, and long-term usability for every plot and context.',
    motif: 'architectural',
    relatedPortfolioFilter: 'Modern',
    deliverables: [
      'Site orientation & zoning concept studies',
      'Spatial relationship & circulation diagrams',
      'Architectural drawing sets & coordination notes',
      'Material mood & daylighting guidance',
    ],
    idealFor: 'New builds, bespoke residences, and multi-level developments seeking a cohesive architectural identity.',
    galleryRoute: '/services/architectural-design',
  },
  {
    slug: 'interior-design',
    title: 'Interior Design',
    shortTitle: 'Interior Design',
    summary: 'Calm, refined interior environments combining warm materials, lighting choreography, and tailored layouts.',
    overview:
      'Interior architecture extends the building story inward—harmonising ceiling lines, joinery, colour palettes, acoustics, textures, and lighting layers for spaces that feel natural to live and work in.',
    motif: 'interior',
    relatedPortfolioFilter: 'Interior',
    deliverables: [
      'Room-by-room furniture & circulation layouts',
      'Finish, texture, and colour palette boards',
      'False ceiling & architectural lighting concepts',
      'Bespoke cabinetry & detailing references',
    ],
    idealFor: 'Living salons, master suites, kitchens, lobbies, boutiques, and full-home interior concepts.',
    galleryRoute: '/services/interior-design',
  },
  {
    slug: 'residential-house-design',
    title: 'Residential House Design',
    shortTitle: 'Residential House Design',
    summary: 'Custom family homes crafted for everyday comfort, privacy, natural flow, and lasting character.',
    overview:
      'Every household lives differently. Our residential design scope considers multigenerational privacy, indoor-outdoor connections, storage efficiency, natural ventilation, and future adaptability.',
    motif: 'residential',
    relatedPortfolioFilter: 'Residential',
    deliverables: [
      'Lifestyle-based room programming',
      'Integrated floor planning & facade concept',
      'Courtyard, verandah & terrace integration',
      'Style exploration across modern to traditional',
    ],
    idealFor: 'Independent homes, villas, duplex residences, and family plots of varied sizes.',
    galleryRoute: '/services/residential-house-design',
  },
  {
    slug: '2d-floor-planning',
    title: '2D Floor Planning',
    shortTitle: '2D Floor Planning',
    summary: 'Clear, readable two-dimensional layouts organizing rooms, walls, openings, and circulation logically.',
    overview:
      'Well-resolved 2D planning is the foundation of a buildable design. Clear labels, logical room adjacencies, and sensible movement paths help you evaluate your space before moving into 3D.',
    motif: 'floor-2d',
    relatedPortfolioFilter: '2D Plans',
    deliverables: [
      'Concept floor-by-floor space zoning',
      'Furniture placement readability layouts',
      'Door, window & stair placement coordination',
      'Revision rounds prior to drawing freeze',
    ],
    idealFor: 'Early feasibility evaluation, plot optimization, and renovation space reconfiguration.',
    galleryRoute: '/services/2d-floor-planning',
  },
  {
    slug: '3d-floor-planning',
    title: '3D Floor Planning',
    shortTitle: '3D Floor Planning',
    summary: 'Cutaway volumetric views that help you understand room proportions, flow, and lighting intuitively.',
    overview:
      'Three-dimensional floor plans bridge the gap between technical lines and lived experience, allowing homeowners to visualize how adjacent spaces open into one another across each level.',
    motif: 'floor-3d',
    relatedPortfolioFilter: '3D Plans',
    deliverables: [
      'Isometric / cutaway spatial floor models',
      'Material tone & flooring zone differentiation',
      'Furniture scale & clearance visualization',
      'Multi-angle preview snapshots',
    ],
    idealFor: 'Homeowners and developers who prefer intuitive spatial clarity alongside technical 2D plans.',
    galleryRoute: '/services/3d-floor-planning',
  },
  {
    slug: 'elevation-design',
    title: 'Elevation Design',
    shortTitle: 'Elevation Design',
    summary: 'Distinguished exterior facades across Modern, Ultra Modern, Classic, Traditional, and Kerala Pattern styles.',
    overview:
      'A facade defines the architectural presence of a building. We study roof silhouettes, shading projections, balcony rhythms, window proportions, texture contrasts, and warm night lighting.',
    motif: 'elevation',
    relatedPortfolioFilter: 'Classic',
    deliverables: [
      'Primary front & side elevation concepts',
      'Style explorations (Modern to Kerala Pattern)',
      'Material, cladding & louver palette direction',
      'Evening architectural lighting mood concepts',
    ],
    idealFor: 'New residences, facade refreshes, and corner-plot statements.',
    galleryRoute: '/services/elevation-design',
  },
  {
    slug: 'commercial-design',
    title: 'Commercial Design',
    shortTitle: 'Commercial Design',
    summary: 'Purposeful workplaces, hospitality venues, and retail spaces structured for clarity and brand presence.',
    overview:
      'Commercial architecture balances visitor arrival experience, operational workflow, daylight comfort, facade visibility, and flexible interior bays built for long-term adaptability.',
    motif: 'commercial',
    relatedPortfolioFilter: 'Commercial',
    deliverables: [
      'Entry, reception & circulation zoning',
      'Street-facing commercial facade studies',
      'Flexible floor plate & service core layouts',
      'Interior brand ambience direction',
    ],
    idealFor: 'Showrooms, offices, boutique hotels, clinics, and mixed-use buildings.',
    galleryRoute: '/services/commercial-design',
  },
  {
    slug: 'farmhouse-design',
    title: 'Farmhouse Design',
    shortTitle: 'Farmhouse Design',
    summary: 'Serene retreats harmonizing verandas, pitched roofs, natural stone, and open surrounding landscapes.',
    overview:
      'Designed around slower living and connection to land, farmhouse concepts emphasize cross-ventilation, deep shaded sit-outs, courtyard framing, and calm low-slung architectural profiles.',
    motif: 'farmhouse',
    relatedPortfolioFilter: 'Farmhouses',
    deliverables: [
      'Master zoning across residence & open grounds',
      'Shaded verandah, deck & courtyard planning',
      'Earth-toned material & roofing concepts',
      'Guest pavilion & driveway approach ideas',
    ],
    idealFor: 'Weekend retreats, country estates, and spacious green plots.',
    galleryRoute: '/services/farmhouse-design',
  },
  {
    slug: 'landscape-design',
    title: 'Landscape Design',
    shortTitle: 'Landscape Design',
    summary: 'Composed outdoor rooms integrating pathways, softscapes, courtyards, water features, and garden lighting.',
    overview:
      'Landscape design frames architecture with living texture—connecting arrival courts, shaded seating pockets, lawn geometry, drainage awareness, and understated exterior illumination.',
    motif: 'landscape',
    relatedPortfolioFilter: 'Landscape',
    deliverables: [
      'Hardscape & pathway geometry layouts',
      'Courtyard, terrace & lawn zoning plans',
      'Planting character & shade strategy',
      'Subtle garden & facade uplighting concepts',
    ],
    idealFor: 'Home gardens, courtyard villas, farmhouses, and hospitality grounds.',
    galleryRoute: '/services/landscape-design',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

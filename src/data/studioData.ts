export type ProjectCategory = 'Brand & Packaging' | 'Strategy & Web';

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface AuditRow {
  dimension: string;
  before: string;
  after: string;
}

export interface CaseStudyImage {
  src: string;
  caption: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface TactileDigitalProof {
  textureHighlight: string;
  materialSpecs: string[];
  digitalTranslation: string[];
}

export interface BeforeAfterMedia {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  clientOrigin: string;
  year: string;
  labBadge?: string;
  categories: ProjectCategory[];
  tags: string[];
  businessOutcome: string;
  macroTextureBadge: string;
  hook: string;
  summary: string;
  coverImage?: string;
  isKovaraSpecimen?: boolean;
  friction: string;
  craft: string;
  impact: string;
  tactileProof: TactileDigitalProof;
  beforeAfter?: BeforeAfterMedia;
  specs: string[];
  palette: PaletteSwatch[];
  auditTable: AuditRow[];
  gallery: CaseStudyImage[];
  reelVideo?: {
    src: string;
    poster: string;
    label: string;
  };
}

export interface OutcomePillar {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  outcomeLine: string;
}

export interface StarterPath {
  index: string;
  title: string;
  audience: string;
  scope: string;
  highlights: string[];
  cadence: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  timeframe: string;
  description: string;
  artifact: string;
}

export interface MotionReel {
  id: string;
  title: string;
  project: string;
  category: string;
  videoSrc: string;
  posterSrc: string;
  duration: string;
}

export const CONTACT_INFO = {
  email: 'dreamdesignofficial10@gmail.com',
  emailHref: 'mailto:dreamdesignofficial10@gmail.com',
  phone: '+91 9484873818',
  phoneHref: 'tel:+919484873818',
  instagram: '@dream_design_official_',
  instagramUrl: 'https://www.instagram.com/dream_design_official_/',
  location: 'Ahmedabad, India',
  overlapHours: '6 PM – 10 PM IST',
};

export const STUDIO_ASSETS = {
  logoHorizontal: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.44.47_AM_8dcb8748.jpeg',
  logoStacked: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.44.47_AM__1__7227d386.jpeg',
  founderPortrait: '/assets/aistudio/portrait_samarth_9d3cf341.png',
};

export const CREDIBILITY_CATEGORIES = [
  'FOOD & BEVERAGE',
  'SKINCARE',
  'D2C LIFESTYLE',
  'HERITAGE FMCG',
];

export const CREDIBILITY_PROOFS = [
  'INDIA & GLOBAL MARKETS',
  'SHELF-TO-SCREEN SYSTEMS',
  'PRINT DIELINES TO NEXT.JS CODE',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kovara',
    index: '01',
    title: 'KŌVARA',
    subtitle: 'Crafted Coffee — Built From Scratch',
    clientOrigin: 'Specialty Coffee · India & D2C',
    year: '2026',
    categories: ['Brand & Packaging', 'Strategy & Web'],
    tags: ['BRAND STORY', 'NAMING', 'PACKAGING', 'CAFÉ SYSTEM', 'MOBILE UX'],
    businessOutcome:
      'Unified café, retail pouch, and QR ordering into one ritual-led D2C ecosystem.',
    macroTextureBadge: 'Natural Kraft · Deep Forest Matte · Mosaic Trim',
    hook: '“Crafted for the Pause. Slow Brew. Strong Soul.” — Transforming coffee from a rushed caffeine transaction into an intentional daily ritual.',
    summary:
      'Complete 0-to-1 brand creation uniting a custom macron serif wordmark, Ember Roast 250g whole-bean pouches, double-wall takeaway cups, framed alabaster café menus, and scan-to-order mobile UX.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.39_AM__1__d41fb18b.jpeg',
    isKovaraSpecimen: false,
    friction:
      'Specialty coffee brands often fall into sterile white-box minimalism or intimidating roast jargon—leaving the takeaway cup, retail bean bag, café menu, and mobile ordering flow completely disconnected.',
    craft:
      'We authored the brand manifesto (“Crafted for the Pause. Slow Brew. Strong Soul.”) and engineered a custom high-contrast serif wordmark anchored by an elongated horizontal macron over the O (KŌVARA). A bespoke geometric pinwheel mosaic borders every touchpoint in Deep Forest Green (#1F3A2E), Warm Champagne Sand (#E8DFCE), and Natural Kraft—extending seamlessly from the 250g Colombia & Ethiopia Ember Roast pouch with visual roast dots and French Press guides, to double-wall takeaway cups, dual-tone carry bags, framed alabaster café menus (₹160–₹280) with SCAN & ORDER QR integration, and physical stamp loyalty cards.',
    impact:
      'A complete 0-to-1 specialty coffee house that enters the market looking like an established cultural icon—bridging physical café hospitality with frictionless D2C bean subscriptions and mobile ordering.',
    tactileProof: {
      textureHighlight: 'Uncoated Sand Cotton Stock · Natural Kraft Valve Pouch · Pinwheel Foil Trim',
      materialSpecs: [
        '250g matte-laminated valve pouch with tactile kraft belly band & roast-level dots',
        '350gsm uncoated champagne-sand alabaster stock for framed menus & stamp loyalty cards',
        'Precision dielines aligning mosaic trim cleanly across cups, bags, and gift cartons',
      ],
      digitalTranslation: [
        'Framed menu QR scan-to-order flow converts footfall directly into repeat mobile buyers',
        'Distinctive macron KŌVARA silhouette reads crisply at 120px Instagram & delivery thumbnails',
        'Brew-guide cards carry directly into mobile product pages to boost 250g bean AOV',
      ],
    },
    specs: [
      'Custom Macron Wordmark',
      'Pinwheel Mosaic Trim',
      '250g Valve Pouch Dielines',
      'Double-Wall Café Cups',
      'QR Scan-to-Order UX',
      'Stamp Loyalty System',
    ],
    palette: [
      { name: 'Deep Forest Green', hex: '#1F3A2E' },
      { name: 'Warm Champagne Sand', hex: '#E8DFCE' },
      { name: 'Natural Kraft', hex: '#B68B59' },
      { name: 'Ember Roast Ink', hex: '#1B1714' },
    ],
    auditTable: [
      {
        dimension: 'Category Positioning',
        before: 'Transactional caffeine utility or intimidating barista jargon',
        after: 'Intentional daily ritual — “Crafted for the Pause”',
      },
      {
        dimension: 'Physical Touchpoints',
        before: 'Generic stock cups and uncoordinated retail bean pouches',
        after: 'Unified pinwheel mosaic trim across pouches, cups, menus & bags',
      },
      {
        dimension: 'Digital Continuity',
        before: 'Disconnected café visit with zero retention loop',
        after: 'Framed menu QR Scan & Order paired with tactile stamp loyalty',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.39_AM__2__0004fb4c.jpeg',
        caption: 'Brand Ecosystem — 250g Front & Back Origin Pouches, Framed Café Menu, QR Loyalty Card & Cup',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.41_AM_aeef8fee.jpeg',
        caption: '“Crafted for the Pause.” — Editorial Café Campaign Direction',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.40_AM__1__514cff77.jpeg',
        caption: '250g Ember Roast Whole Bean Matte-Green Valve Pouch & Natural Kraft Band',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.41_AM__1__dc96f598.jpeg',
        caption: 'Shelf-to-Screen Continuity — Double-Wall Cup, Custom Macron Wordmark & Mobile Ordering UI',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.38_AM__2__3f79d1a0.jpeg',
        caption: 'Origin Sketchbook — Hand-Drawn KŌVARA Macron Serif & Mosaic Trim Explorations',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.39_AM_c879cae5.jpeg',
        caption: 'Print Proofing & Structural Dieline Sheets on Studio Cutting Mat',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.38_AM__1__3da40a8d.jpeg',
        caption: '0-to-1 Craft Progression — Sketchbook & Print Proofs to Final Pouches & Takeaway Cups',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.40_AM_a74b7ead.jpeg',
        caption: 'Hand-Held Double-Wall Takeaway Cup with Pinwheel Mosaic Trim',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.41_AM__2__eaa4401d.jpeg',
        caption: 'Custom KŌVARA Macron Wordmark & Debossed Geometric Pattern Sheet',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.38_AM_78075984.jpeg',
        caption: 'Production Artboards — Multi-SKU Cup Sizes, Typography & Packaging Grid',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.40_AM__2__5fb77378.jpeg',
        caption: 'Studio Product Frame — Matte Forest Double-Wall Cup & Roasted Beans',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.37_AM__1__63b24a1d.jpeg',
        caption: 'Vector Craft — Custom Macron Letterforms & Cup Silhouette Engineering',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.38.37_AM_6ae00cb2.jpeg',
        caption: 'Studio Production Pipeline — Sketch-to-Vector, Artboards & E-Commerce Preview',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.38_AM_34379f92.jpeg',
        caption: 'Complete Brand World Sheet — Controlled Palette, Signage, Café Menu, Pouches & Cups',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'gina-jazira',
    index: '02',
    title: 'Gina Jazira',
    subtitle: 'Category Repositioning — 25-Year Legacy FMCG',
    clientOrigin: 'Spiced Beverages · India',
    year: '2026',
    categories: ['Brand & Packaging'],
    tags: ['CATEGORY REPOSITIONING', 'PACKAGING ARCHITECTURE', 'BOTANICAL ART', 'CAMPAIGN'],
    businessOutcome:
      'Transformed a ₹10 commodity soda into a modern craft-beverage contender without altering the liquid.',
    macroTextureBadge: 'Metallic Amber Ink · Etched Botanicals · Heritage Seal',
    hook: 'Elevating a 25-year Indian spiced soda from a commodity SKU into an unapologetic, craft-spiced D2C beverage built for modern retail and quick-commerce.',
    summary:
      'Full packaging architecture overhaul replacing loud starburst gradients with an apothecary heritage crest, golden-amber stacked typography, etched botanical line art, and sensory campaign photography.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.48_AM__1__5b160384.jpeg',
    friction:
      'Despite 25 years of beloved heritage flavor, Gina Jazira was trapped behind loud yellow-and-red starburst gradients and fragmented typographic hierarchy—reading as a generic commodity bottle with weak legibility in quick-commerce thumbnails.',
    craft:
      'We re-engineered the bottle from neck to base: a circular apothecary heritage crest (“GINA · 25 YEARS”) commands the shoulder, while a vertically stacked architectural JAZIRA wordmark illuminates the center label in golden amber. Roasted-spice earth tones (Burnt Orange #C76A2F, Dark Burgundy #4C2427, Amber Soda #713F1E) replace neon primaries, complemented by fine etched spice botanicals and sunlit sensory flat-lay campaign art direction.',
    impact:
      'Instant shelf authority and scroll-stopping quick-commerce clarity—transforming perception from commodity refreshment to heritage craft-spiced soda without losing mass-market warmth.',
    tactileProof: {
      textureHighlight: 'Matte Shrink-Sleeve · Spot Metallic Amber Ink · Etched Spice Line-Art',
      materialSpecs: [
        'Full-body contoured shrink-sleeve dieline engineered for zero distortion over curved PET',
        'High-opacity matte burgundy base with luminous golden-amber spot ink on JAZIRA centerpiece',
        'Shoulder apothecary crest (“GINA · 25 YEARS”) + natural twine neck-tag edition option',
      ],
      digitalTranslation: [
        'Stacked high-contrast JAZIRA typography stays readable at 160px Blinkit, Zepto & Instamart cards',
        'Condensation macro & spice-splash imagery engineered for high thumb-stop paid Meta/Instagram ads',
        'Cohesive spice palette drives higher perceived shelf value and retail sell-through velocity',
      ],
    },
    beforeAfter: {
      beforeSrc: '/assets/extracted/gina_before.png',
      afterSrc: '/assets/extracted/gina_after.png',
      beforeLabel: 'BEFORE · LEGACY COMMODITY',
      afterLabel: 'AFTER · CRAFT REPOSITIONING',
      caption: 'Drag the handle to inspect the bottle transformation — same liquid, elevated shelf equity.',
    },
    specs: [
      'Shrink-Sleeve Bottle Dieline',
      'Apothecary Heritage Seal',
      'Stacked Condensed Display Type',
      'Etched Botanical Line-Art',
      'Quick-Commerce Hero System',
      'Sensory Motion Direction',
    ],
    palette: [
      { name: 'Burnt Orange', hex: '#C76A2F' },
      { name: 'Dark Burgundy', hex: '#4C2427' },
      { name: 'Amber Soda', hex: '#713F1E' },
      { name: 'Warm Off-White', hex: '#FAF0E8' },
    ],
    auditTable: [
      {
        dimension: 'Visual Hierarchy',
        before: 'Competing starbursts, clip-art script, low contrast on dark liquid',
        after: 'Shoulder heritage seal + golden illuminated stacked JAZIRA centerpiece',
      },
      {
        dimension: 'Flavor Signaling',
        before: 'Synthetic yellow label disconnected from real roasted spices',
        after: 'Amber spice palette with etched star anise, cardamom & citrus botanicals',
      },
      {
        dimension: 'Quick-Commerce Readiness',
        before: 'Illegible at 160px mobile grid thumbnail size',
        after: 'High-contrast silhouette instantly recognizable across Blinkit & Zepto',
      },
    ],
    gallery: [
      {
        src: '/assets/extracted/gina_2_1024x1536.png',
        caption: 'Typography System & Roasted-Spice Color Architecture (#C76A2F · #4C2427 · #713F1E)',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.48_AM__2__b3fcdd74.jpeg',
        caption: 'High-Speed Spice & Citrus Splash Campaign Direction',
        aspect: 'portrait',
      },
      {
        src: '/assets/extracted/gina_3_1024x1536.png',
        caption: 'Editorial Flat-Lay — Cardamom, Cinnamon, Star Anise & Chilled Citrus',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.50_AM_32c47b1d.jpeg',
        caption: 'Condensation Macro — Tactile legibility over chilled amber liquid',
        aspect: 'portrait',
      },
    ],
    reelVideo: {
      src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.23_AM__1__40c0c66d.mp4',
      poster: '/assets/posters/reel_4.jpg',
      label: 'Gina Jazira — Spice Ignition Launch Film',
    },
  },
  {
    id: 'nishant-soo-rich',
    index: '03',
    title: 'Nishant & Soo Rich',
    subtitle: 'Cultural Category Creation & Ritual Strategy',
    clientOrigin: 'Fragrance & Rest Wellness · India',
    year: '2026',
    categories: ['Strategy & Web', 'Brand & Packaging'],
    tags: ['CULTURAL ARCHITECTURE', 'DEVANAGARI TYPE', 'CATEGORY STRATEGY', 'PACKAGING'],
    businessOutcome:
      'Replaced generic minimalism with unapologetic Indian ritual craft to command gifting margins.',
    macroTextureBadge: 'Linen Rigid Box · Brushed Brass Cap · Fine Cotton Label',
    hook: 'Escaping the clinical trap—proving Indian luxury belongs neither to dated souvenir attar nor sterile Western minimalism.',
    summary:
      'Controlled cultural maximalism for Nishant Fragrance paired with a category-creation blueprint for Soo Rich Sleep—replacing sterile medical framing with intentional evening ritual architecture.',
    coverImage: '/assets/extracted/nishant_1_1536x1024.png',
    friction:
      'Modern Indian fragrance and wellness founders face a false binary: outdated bazaar aesthetics or copy-paste Western black-and-white minimalism. Meanwhile, sleep wellness brands trap themselves in cold, clinical pharmacy messaging that triggers price sensitivity.',
    craft:
      'For Nishant, we engineered controlled cultural maximalism—locking intricate Indian geometric and floral motifs inside a disciplined architectural border frame around a luminous saffron-gold sun bearing unapologetic Devanagari typography (निशांत), housed in linen-lined candlelit unboxing. In parallel, we mapped an Aesop-grade sensory restraint and Blue Tokai category-education framework for Soo Rich, reframing sleep supplements into “Intentional Rest” rituals.',
    impact:
      'Immediate differentiation against generic monochrome perfume bottles and clinical wellness packs—lowering price sensitivity and unlocking a scalable ritual ecosystem designed for gifting and organic word-of-mouth.',
    tactileProof: {
      textureHighlight: 'Textured Cotton Label · Brushed Brass Cap · Raw Linen Keepsake Box',
      materialSpecs: [
        'Heavy-wall square apothecary glass with custom brushed-brass weighted cap hardware',
        'Uncoated textured cotton label stock holding crisp micro-linework across vermilion & indigo borders',
        'Raw woven-linen rigid box lined with champagne silk insert engineered for festive gifting',
      ],
      digitalTranslation: [
        'Luminous saffron focal disc creates unmistakable pattern-interrupt on crowded fragrance feeds',
        'Warm candlelit ritual photography elevates perceived ticket size and lowers ad CPA',
        'Category-education narrative translates directly into high-converting D2C landing page sections',
      ],
    },
    specs: [
      'Devanagari Custom Lockup (निशांत)',
      'Architectural Border Motif Grid',
      'Linen-Lined Rigid Box Spec',
      'Brushed Brass Cap Hardware',
      'Soo Rich Ritual Playbook',
      'Category Narrative Architecture',
    ],
    palette: [
      { name: 'Luminous Saffron', hex: '#E8BC2C' },
      { name: 'Vermilion Lacquer', hex: '#8F2418' },
      { name: 'Indigo Trim', hex: '#284C63' },
      { name: 'Raw Linen', hex: '#DCCBB5' },
    ],
    auditTable: [
      {
        dimension: 'Cultural Stance',
        before: 'Generic Western monochrome minimalism or dated souvenir motifs',
        after: 'Unapologetic Devanagari typography framed in geometric precision',
      },
      {
        dimension: 'Wellness Framing (Soo Rich)',
        before: 'Clinical medical sleep-aid positioning with high price friction',
        after: '“Intentional Rest” evening ritual ecosystem with category education',
      },
      {
        dimension: 'Unboxing & Gifting',
        before: 'Thin folding cartons lacking tactile ceremony',
        after: 'Warm candlelit linen-cradled glass bottle built for keepsake gifting',
      },
    ],
    gallery: [
      {
        src: '/assets/extracted/nishant_1_1536x1024.png',
        caption: 'Nishant Fragrance — 4-Part Candlelit Ritual, Linen Unboxing & Architectural Label Study',
        aspect: 'landscape',
      },
    ],
    reelVideo: {
      src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.22_AM_b18e2866.mp4',
      poster: '/assets/posters/reel_3.jpg',
      label: 'Fragrance Perception Gap — Before & After Brand Transformation',
    },
  },
  {
    id: 'cinderworks',
    index: '04',
    title: 'CINDERWORKS',
    subtitle: 'Custom D2C Storefront & Roast Atelier',
    clientOrigin: 'Specialty Coffee & Merch · International',
    year: '2026',
    labBadge: 'OFF-MENU STUDIO LAB',
    categories: ['Strategy & Web', 'Brand & Packaging'],
    tags: ['CUSTOM D2C STOREFRONT', 'PACKAGING', 'MERCH ECOSYSTEM', 'NEXT.JS & SHOPIFY'],
    businessOutcome:
      'Engineered a cohesive dark-roast packaging and custom D2C storefront system built to scale beans, glassware, and merch.',
    macroTextureBadge: 'Obsidian Soft-Touch · Copper Hot Foil · Gable Gift Box',
    hook: '“Inspired by Fire. Shaped by Ritual.” — Architectural dark-roast packaging, brutalist retail niches, and a conversion-ready D2C storefront ecosystem.',
    summary:
      'A complete specialty roast atelier and D2C storefront architecture spanning matte-black copper-foil pouches, bespoke tasting glassware, heavy-canvas totes, loyalty cards, and high-speed Next.js/Shopify product storytelling.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.51_AM_917a8658.jpeg',
    friction:
      'Dark-roast specialty coffee often looks aggressive or outdated, failing to convert casual café guests into loyal merch buyers, retail bean subscribers, and repeat online D2C orders.',
    craft:
      'We forged a raw material vocabulary of charred ember, brushed copper, and raw travertine concrete around the crisp C|W vertical divider monogram. From 250g matte-black valve pouches with copper foil stamping and kraft Batch No. 014 pour-over cards, to fluted tasting glasses, matte-black ceramic mugs, gable gift carriers, heavy duck-canvas totes, and a custom D2C storefront layout—every physical and digital touchpoint reinforces the same creed: Raw. Roasted. Real.',
    impact:
      'Transforms a coffee roaster into a wearable, collectible D2C lifestyle atelier—multiplying average order value across beans, glassware, apparel, and subscription bundles.',
    tactileProof: {
      textureHighlight: 'Soft-Touch Matte Black Laminate · Ember Copper Hot Foil · Heavy Duck Canvas',
      materialSpecs: [
        '250g soft-touch obsidian valve pouch stamped with ember-copper hot foil typography',
        'Die-cut matte-black gable gift carrier with custom C|W wax-style tissue seal & Batch No. cards',
        'Kiln-fired ceramic mugs, etched tasting glassware & 10-stamp heavy cardstock loyalty cards',
      ],
      digitalTranslation: [
        'Dark editorial product photography pairs natively with sub-second Next.js / Shopify PDP layouts',
        'Cross-merchandising bundle architecture lifts cart value across beans, kettles, and glassware',
        'Unified C|W visual grammar drives instant recognition across paid reels and mobile checkout',
      ],
    },
    specs: [
      'Custom Next.js / Shopify Architecture',
      '250g Matte-Black Copper Foil Pouch',
      'Bespoke Glassware & Ceramic Mugs',
      'Gable Gift Box & Tissue Seal',
      'Apparel, Caps & Heavy Totes',
      '10-Stamp Atelier Loyalty System',
    ],
    palette: [
      { name: 'Charred Obsidian', hex: '#141211' },
      { name: 'Ember Copper', hex: '#C86428' },
      { name: 'Raw Concrete', hex: '#B5B0A8' },
      { name: 'Warm Alabaster', hex: '#F1ECE2' },
    ],
    auditTable: [
      {
        dimension: 'Material Language',
        before: 'Flat brown kraft bags indistinguishable on café shelves',
        after: 'Obsidian matte laminate + ember copper foil paired with stone & wood',
      },
      {
        dimension: 'D2C Storefront & AOV',
        before: 'Single-SKU roasted bean listing with generic template theme',
        after: 'Custom D2C ecosystem bundling beans, glassware, kettles, totes & drops',
      },
      {
        dimension: 'Retail Experience',
        before: 'Standard counter display with weak brand recall',
        after: 'Sculpted travertine niche walls and concrete tasting plinths',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.50_AM__2__82872e6b.jpeg',
        caption: 'The Pour-Over Ritual — Copper Kettle, Matte C|W Mug & Batch No. 014 Origin Card',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.51_AM__3__fb973fe8.jpeg',
        caption: 'Complete Brand Ecosystem — Glassware, Gift Box, Kettle, Merch, Loyalty & Atelier Sessions',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.51_AM__1__9fa2a6b9.jpeg',
        caption: 'Street Presence — Heavy Canvas C|W Tote & Double-Wall Takeaway Sleeve',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.51_AM__2__2e2675ab.jpeg',
        caption: 'Bespoke Coffee Glasses — Designed for Rituals, Built to Last',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.38_AM__2__a6aa99e2.jpeg',
        caption: 'Spatial Architecture — Concrete Plinth & Sculpted Travertine Retail Niche Wall',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.39_AM_26dfa941.jpeg',
        caption: 'Raw · Roast · Ritual — Material & Equipment Triptych',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.38_AM__1__9c66cad4.jpeg',
        caption: 'Charred Botanicals & Material Swatch Study (Charred Wood, Copper, Concrete)',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.39_AM__1__0eb9ce9c.jpeg',
        caption: 'Editorial Typography & Raw Brick Tension — Inspired by Fire, Shaped by Ritual',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'vyora',
    index: '05',
    title: 'VYORA',
    subtitle: 'Beauty in Rituals — Luxury Eau de Parfum',
    clientOrigin: 'Fine Fragrance · Milan, Italy',
    year: '2026',
    labBadge: 'OFF-MENU STUDIO LAB',
    categories: ['Brand & Packaging'],
    tags: ['LUXURY IDENTITY', 'MONOGRAM', 'FLUTED GLASS', 'BLIND EMBOSSING', 'LAUNCH AD FILM'],
    businessOutcome:
      'Positioned a debut fragrance house for European boutique shelf authority with fluted glass and blind-embossed cartons.',
    macroTextureBadge: '400gsm Dyed Olive Cotton · Blind Emboss · Champagne Foil',
    hook: '“Every Ritual Speaks Without Words.” — Quiet European botanical luxury cast in fluted olive glass and blind-debossed flora.',
    summary:
      'Complete identity, custom calligraphic & monogram, fluted amber-olive glass flacon, botanical blind-embossed carton, campaign portraiture, and luxury perfume launch ad film.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.40_AM__1__8645c4ec.jpeg',
    friction:
      'New fine-fragrance entrants struggle to command European shelf prestige without centuries of heritage—often over-indexing on loud gold bling that undermines tactile credibility.',
    craft:
      'We paired an understated calligraphic ampersand monogram (&) and custom flared serif wordmark with deeply fluted olive-amber glass that refracts morning light. The outer carton layers blind-embossed botanical engravings beneath micro-stamped champagne gold foil on 400gsm dyed olive cotton board, supported by golden-hour chamomile portraiture and a luxury perfume launch ad film.',
    impact:
      'An unmistakable quiet-luxury silhouette that communicates Milanese editorial heritage at first glance—built for flagship boutiques, gifting, and high-margin D2C launch campaigns.',
    tactileProof: {
      textureHighlight: '400gsm Dyed Olive Cotton Board · Multi-Level Blind Emboss · Champagne Foil',
      materialSpecs: [
        'Custom vertically fluted olive-amber glass flacon paired with brushed gold collar & cap',
        '400gsm dyed olive uncoated cotton folding carton with deep botanical blind embossing',
        'Precision hot-foil stamping for the calligraphic & monogram and VYORA wordmark',
      ],
      digitalTranslation: [
        'Fluted glass light refraction turns every 9:16 launch ad frame into immediate luxury proof',
        'High-tactility macro carton closeups anchor D2C product pages and reduce price objection',
        'Modular wordmark, monogram, and botanical brand seal scale effortlessly across social & web',
      ],
    },
    specs: [
      'Custom Calligraphic & Monogram',
      'Fluted Glass Flacon Direction',
      '400gsm Dyed Olive Cotton Stock',
      'Botanical Blind Embossing',
      'Champagne Gold Hot Foil',
      'Luxury Launch Ad Film & Seal',
    ],
    palette: [
      { name: 'Botanical Olive', hex: '#4B4A2E' },
      { name: 'Amber Elixir', hex: '#B4882A' },
      { name: 'Champagne Foil', hex: '#DFC59B' },
      { name: 'Chamomile Cream', hex: '#F3ECE1' },
    ],
    auditTable: [
      {
        dimension: 'Bottle Tactility',
        before: 'Standard flat rectangular fragrance glass',
        after: 'Architectural fluted olive-amber glass catching natural light',
      },
      {
        dimension: 'Carton Finish',
        before: 'Flat printed matte box with generic typography',
        after: 'Blind-embossed botanical engravings + champagne foil wordmark',
      },
      {
        dimension: 'Launch Storytelling',
        before: 'Static white-background product renders',
        after: 'Sunlit Milanese ritual campaign + luxury perfume launch ad film',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.41_AM__2__d2edcb22.jpeg',
        caption: 'Custom Wordmark, Calligraphic & Monogram & Embossed Carton Detail',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.40_AM__2__0386faf8.jpeg',
        caption: 'Unboxing Choreography — Fluted 100ml Flacon & Chamomile Botanicals',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.41_AM_29508cb0.jpeg',
        caption: 'Editorial Campaign Portraiture — Warm Golden-Hour Atmosphere',
        aspect: 'portrait',
      },
    ],
    reelVideo: {
      src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.22_AM_743d5f51.mp4',
      poster: '/assets/posters/reel_1.jpg',
      label: 'VYORA — Luxury Perfume Launch Ad Film',
    },
  },
];

export const MOTION_REELS: MotionReel[] = [
  {
    id: 'reel-vyora-launch-ad',
    title: 'Luxury Perfume Launch Ad Film',
    project: 'VYORA · Milan',
    category: 'Launch Ad Film',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.22_AM_743d5f51.mp4',
    posterSrc: '/assets/posters/reel_1.jpg',
    duration: '0:08',
  },
  {
    id: 'reel-studio-showreel',
    title: 'Selected Works Showreel',
    project: 'Dream Design',
    category: 'Studio Showreel',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.22_AM__1__07e01a0f.mp4',
    posterSrc: '/assets/posters/reel_2.jpg',
    duration: '0:06',
  },
  {
    id: 'reel-fragrance-audit',
    title: 'Perception Gap Breakdown',
    project: 'Indian Fragrance Study',
    category: 'Instagram Growth Reel',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.22_AM_b18e2866.mp4',
    posterSrc: '/assets/posters/reel_3.jpg',
    duration: '0:12',
  },
  {
    id: 'reel-gina-fire',
    title: 'Spice Ignition Transition',
    project: 'Gina Jazira',
    category: 'Launch Motion',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.23_AM__1__40c0c66d.mp4',
    posterSrc: '/assets/posters/reel_4.jpg',
    duration: '0:09',
  },
  {
    id: 'reel-vyora-identity',
    title: 'Wordmark & Seal Reveal',
    project: 'VYORA · Milan',
    category: 'Identity Motion',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_3.36.23_AM_b6a32f5f.mp4',
    posterSrc: '/assets/posters/reel_5.jpg',
    duration: '0:05',
  },
];

export const OUTCOME_PILLARS: OutcomePillar[] = [
  {
    index: '01',
    title: 'Brand Identity & Packaging',
    summary:
      'Positioning, naming, visual systems, print-ready dielines, and photorealistic 3D mockups engineered to win the shelf in 2 seconds.',
    deliverables: [
      'Category Positioning & Brand Naming',
      'Custom Wordmarks, Monograms & Visual Systems',
      'Print-Ready Structural Dielines & Foil / Emboss Specs',
      'Photorealistic 3D Packaging Mockups & SKU Architecture',
    ],
    outcomeLine: 'Built to command shelf authority & quick-commerce clarity.',
  },
  {
    index: '02',
    title: 'Launch Content & Campaigns',
    summary:
      'Instagram 9-grid launch systems, storytelling Reels, paid-ad creatives, and ongoing growth direction that make tactile packaging feel tangible on screen.',
    deliverables: [
      'Instagram 9-Grid Launch Systems & Art Direction',
      'Storytelling Reels & Luxury Launch Ad Films',
      'High-Thumbstop Paid Social Ad Creatives',
      'Sensory Flat-Lays & Organic Growth Direction',
    ],
    outcomeLine: 'Engineered to turn scrolls into high-intent product clicks.',
  },
  {
    index: '03',
    title: 'Digital & Web Experience',
    summary:
      'Custom Figma UI/UX, full-stack Next.js and Shopify builds, smooth motion choreography, and conversion architecture built directly by the studio that designed your brand.',
    deliverables: [
      'Custom Editorial Figma UI/UX & Design Systems',
      'Next.js & Shopify High-Converting D2C Storefronts',
      'GPU-Accelerated GSAP / Motion Choreography',
      'Mobile-First PDP Conversion & 95+ Lighthouse Speed',
    ],
    outcomeLine: 'Zero handoff decay between brand identity and live code.',
  },
];

export const STARTER_PATHS: StarterPath[] = [
  {
    index: 'PATH 01',
    title: 'Brand & Packaging Starter',
    audience: 'For founders launching a hero SKU or repositioning a legacy product.',
    scope:
      'Positioning, custom visual identity, primary packaging dielines, finish specifications, and press-ready production mechanicals.',
    highlights: [
      'Brand Strategy & Custom Identity',
      'Hero SKU Dielines & Print Specs',
      'Photorealistic 3D & Retail Visuals',
    ],
    cadence: '4 Weeks · 50/50 Milestone',
  },
  {
    index: 'PATH 02',
    title: 'Full Brand-to-Web Launch',
    audience: 'For ambitious D2C & F&B brands launching shelf + storefront together.',
    scope:
      'End-to-end brand world, multi-SKU tactile packaging, launch campaign visuals, and a custom-engineered Next.js or Shopify storefront.',
    highlights: [
      'Complete Brand World & Multi-SKU Packaging',
      'Instagram Launch 9-Grid & Ad Reels',
      'Custom Next.js / Shopify Flagship Build',
    ],
    cadence: '6 – 8 Weeks · 50/50 Milestone',
  },
  {
    index: 'PATH 03',
    title: 'Creative & Growth Partner',
    audience: 'For post-launch brands scaling seasonal drops, ads, and conversion.',
    scope:
      'Dedicated monthly creative direction covering new SKU extensions, storytelling Reels, paid social ad sets, and continuous storefront CRO.',
    highlights: [
      'Monthly Launch Reels & Paid Ad Systems',
      'New SKU Packaging & Drop Campaigns',
      'Ongoing Landing Pages & Web Iteration',
    ],
    cadence: 'Monthly Retainer · Direct Founder Access',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Audit',
    timeframe: 'Days 1–2',
    description:
      'Sharp perception-gap diagnosis of your current shelf presence, competitors, packaging hierarchy, and mobile storefront friction.',
    artifact: '15-Min Video & Written Teardown',
  },
  {
    step: '02',
    title: 'Strategy & Identity',
    timeframe: 'Weeks 1–2',
    description:
      'Positioning blueprint, naming refinement, custom wordmark/monogram craft, typography hierarchy, and color architecture.',
    artifact: 'Brand World & Direction Deck',
  },
  {
    step: '03',
    title: 'Packaging & Assets',
    timeframe: 'Weeks 3–4',
    description:
      'Print-ready structural dielines, cotton stock & foil specs, 3D mockups, sensory campaign frames, and Instagram launch visuals.',
    artifact: 'Press Mechanicals + Launch Kit',
  },
  {
    step: '04',
    title: 'Market Launch',
    timeframe: 'Weeks 5–6+',
    description:
      'Custom Next.js / Shopify engineering, motion polish, speed optimization, print-vendor sign-off, and coordinated launch rollout.',
    artifact: 'Live Storefront & Rollout Support',
  },
];

export const MARQUEE_ITEMS = [
  'BRAND IDENTITY',
  'TACTILE PACKAGING',
  'NEXT.JS & SHOPIFY',
  'INSTAGRAM GROWTH',
  "DESIGNED BEFORE IT'S SEEN",
];

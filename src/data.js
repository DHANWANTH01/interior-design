const u = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const FALLBACK_IMG = u('1618221195710-dd6b41faaea6');

export const HERO_IMG = u('1618221195710-dd6b41faaea6', 2400);

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    title: 'Residential Interior Design',
    desc: 'Complete home interiors designed around the way you live — warm, layered and unmistakably yours, from the first sketch to the final cushion.',
    bestFor: 'Best for: full homes & villas',
    price: 'From ₹12L · indicative',
    img: u('1600585154340-be6161a56a0c'),
    layout: 'feature',
  },
  {
    title: 'Commercial Interior Design',
    desc: 'Offices, boutiques, cafes and hotels that work as beautifully as they look — spaces that welcome clients and energise teams.',
    bestFor: 'Best for: offices, cafes & hotels',
    price: 'From ₹18L · indicative',
    img: u('1600607687939-ce8a6c25118c'),
  },
  {
    title: 'Luxury Living Rooms',
    desc: 'The heart of the home, composed with sculptural furniture, layered lighting and art that starts conversations.',
    bestFor: 'Best for: one-room transformations',
    price: 'From ₹3.5L · indicative',
    img: u('1600210492486-724fe5c67fb0'),
  },
  {
    title: 'Bedroom Design',
    desc: 'Serene, deeply comfortable bedrooms — soft palettes, tailored upholstery and lighting that eases you into rest.',
    bestFor: 'Best for: master suites & guest rooms',
    price: 'From ₹2.8L · indicative',
    img: u('1616594039964-ae9021a400a0'),
    layout: 'tall',
  },
  {
    title: 'Modular Kitchens',
    desc: 'Precision-built kitchens in stone, timber and brass — beautiful to cook in, effortless to keep, made to last decades.',
    bestFor: 'Best for: new kitchens & remodels',
    price: 'From ₹4.5L · indicative',
    img: u('1556911220-bff31c812dba'),
  },
  {
    title: 'Furniture & Decor Styling',
    desc: 'Bespoke furniture, curated objects and art, styled room by room until every surface feels considered.',
    bestFor: 'Best for: ready homes needing warmth',
    price: 'From ₹1.5L · indicative',
    img: u('1524758631624-e2822e304c36'),
  },
  {
    title: 'Space Planning',
    desc: 'Intelligent layouts that make every square foot earn its place — flow, light and proportion, resolved on paper first.',
    bestFor: 'Best for: awkward layouts & new builds',
    price: 'From ₹75K · indicative',
    img: u('1600566753086-00f18fb6b3ea'),
    layout: 'wide',
  },
  {
    title: 'Renovation & Remodeling',
    desc: 'Thoughtful transformations of existing homes — structure, services and finishes renewed without losing the soul of the house.',
    bestFor: 'Best for: older homes, full renewal',
    price: 'From ₹10L · indicative',
    img: u('1600607687920-4e2a09cf159d'),
  },
];

export const PROJECTS = [
  {
    name: 'The Modern Villa',
    category: 'Residential',
    location: 'Assagao, Goa',
    style: 'Warm Minimal',
    area: '4,800 sq ft',
    year: '2025',
    img: u('1613977257363-707ba9348227'),
    span: 'span-7',
  },
  {
    name: 'Urban Luxury Apartment',
    category: 'Residential',
    location: 'Bandra West, Mumbai',
    style: 'Contemporary',
    area: '2,150 sq ft',
    year: '2025',
    img: u('1522708323590-d24dbb6b0267'),
    span: 'span-5',
  },
  {
    name: 'Scandinavian Residence',
    category: 'Residential',
    location: 'Whitefield, Bengaluru',
    style: 'Scandinavian',
    area: '2,600 sq ft',
    year: '2024',
    img: u('1631679706909-1844bbd07221'),
    span: 'span-5',
  },
  {
    name: 'Contemporary Living Room',
    category: 'Living',
    location: 'Besant Nagar, Chennai',
    style: 'Warm Minimal',
    area: '720 sq ft',
    year: '2026',
    img: u('1618220179428-22790b461013'),
    span: 'span-7',
  },
  {
    name: 'Elegant Master Bedroom',
    category: 'Bedroom',
    location: 'Fort Kochi, Kochi',
    style: 'Quiet Luxury',
    area: '540 sq ft',
    year: '2025',
    img: u('1617806118233-18e1de247200'),
    span: 'span-4',
  },
  {
    name: 'Minimalist Kitchen',
    category: 'Kitchen',
    location: 'Adyar, Chennai',
    style: 'Minimalist',
    area: '380 sq ft',
    year: '2025',
    img: u('1556909114-f6e7ad7d3136'),
    span: 'span-4',
  },
  {
    name: 'Luxury Penthouse',
    category: 'Residential',
    location: 'Worli, Mumbai',
    style: 'Modern Classic',
    area: '5,400 sq ft',
    year: '2024',
    img: u('1600596542815-ffad4c1539a9'),
    span: 'span-4',
  },
  {
    name: 'Modern Commercial Space',
    category: 'Commercial',
    location: 'Business Bay, Dubai',
    style: 'Industrial Luxe',
    area: '6,200 sq ft',
    year: '2025',
    img: u('1600121848594-d8644e57abab'),
    span: 'span-6',
  },
  {
    name: 'The Courtyard House',
    category: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    style: 'Tropical Modern',
    area: '3,900 sq ft',
    year: '2026',
    img: u('1600585152220-90363fe7e115'),
    span: 'span-6',
  },
];

export const PROJECT_FILTERS = [
  'All',
  'Residential',
  'Commercial',
  'Living',
  'Bedroom',
  'Kitchen',
];

export const GALLERY = [
  { img: u('1586023492125-27b2c045efd7', 900), caption: 'Sculptural Lounge Chair', category: 'Furniture', h: 620 },
  { img: u('1493809842364-78817add7ffb', 900), caption: 'Warm Minimal Living', category: 'Living Rooms', h: 480 },
  { img: u('1507473885765-e6ed057f782c', 900), caption: 'Statement Pendant Light', category: 'Lighting', h: 700 },
  { img: u('1595526114035-0d45ed16cfbf', 900), caption: 'Calm Master Bedroom', category: 'Bedrooms', h: 520 },
  { img: u('1615873968403-89e068629265', 900), caption: 'Layered Textures', category: 'Details', h: 660 },
  { img: u('1556912173-3bb406ef7e77', 900), caption: 'Marble & Brass Kitchen', category: 'Kitchens', h: 480 },
  { img: u('1615529182904-14819c35db37', 900), caption: 'Reading Corner', category: 'Living Rooms', h: 620 },
  { img: u('1513506003901-1e6a229e2d15', 900), caption: 'Ambient Glow', category: 'Lighting', h: 500 },
  { img: u('1617104678098-de229db51175', 900), caption: 'Architectural Detail', category: 'Architecture', h: 680 },
  { img: u('1484154218962-a197022b5858', 900), caption: 'Chef’s Kitchen', category: 'Kitchens', h: 520 },
  { img: u('1618221118493-9cfa1a1c00da', 900), caption: 'Evening in the Lounge', category: 'Living Rooms', h: 600 },
  { img: u('1598928506311-c55ded91a20c', 900), caption: 'Soft Neutrals', category: 'Bedrooms', h: 480 },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Consultation',
    desc: 'We begin with a relaxed conversation — your lifestyle, tastes, budget and dreams for the space. We listen first, then measure and photograph every corner.',
  },
  {
    num: '02',
    title: 'Concept & Planning',
    desc: 'Mood boards, spatial layouts and a clear design direction take shape. You see the vision before a single wall is touched.',
  },
  {
    num: '03',
    title: 'Design Development',
    desc: 'Detailed drawings, 3D visualisations and joinery details refine the concept into a build-ready design you can walk through virtually.',
  },
  {
    num: '04',
    title: 'Material Selection',
    desc: 'Stone, timber, fabric, brass and paint — we curate every material with you, balancing beauty, durability and budget.',
  },
  {
    num: '05',
    title: 'Execution & Styling',
    desc: 'Our trusted craftsmen build to millimetre precision while we supervise every site visit. Then comes the styling — art, objects, light.',
  },
  {
    num: '06',
    title: 'Final Handover',
    desc: 'A meticulous final walkthrough, snag-free handover and a home that is ready to live in from day one — down to the last cushion.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Maison Aurelia turned our apartment into a home we never want to leave. Every detail feels considered — the light, the textures, the way the rooms flow. They listened to us at every step.',
    name: 'Priya Raghavan',
    role: 'Homeowner, Chennai',
    project: 'Project: 4BHK, Besant Nagar',
    img: u('1494790108377-be9c29b29330', 200),
  },
  {
    quote:
      'We gave them an empty shell and a tight deadline. They delivered a penthouse that our guests now photograph more than we do. Flawless execution, zero stress on our side.',
    name: 'Arjun Mehta',
    role: 'Founder, Mehta Capital — Mumbai',
    project: 'Project: Penthouse, Worli',
    img: u('1507003211169-0a1dd7228f2d', 200),
  },
  {
    quote:
      'The team understood our boutique hotel brief instantly. The lobby they designed has become the most photographed corner of the property — bookings followed.',
    name: 'Sarah D’Souza',
    role: 'Director, Casa Serena Hotels — Bengaluru',
    project: 'Project: Boutique hotel, Bengaluru',
    img: u('1438761681033-6461ffad8d80', 200),
  },
];

export const ARTICLES = [
  {
    title: 'Top Interior Design Trends of 2026',
    category: 'Trends',
    date: '18 December 2026',
    readTime: '6 min read',
    img: u('1615875605825-5eb9bb5d52ac'),
    excerpt:
      'Warm minimalism, sculptural stone, quiet luxury and biophilic calm — the ideas shaping the most beautiful homes of the year.',
    learn: 'What you’ll learn: the 5 ideas shaping homes this year — and which ones to skip.',
    body: [
      'If 2025 was about stripping back, 2026 is about warming up. The year’s most compelling interiors keep the calm of minimalism but layer it with texture, colour and craft. Think honed travertine against lime-washed walls, walnut joinery softened by bouclé, and brass details that catch the evening light.',
      'Colour is returning — quietly. Espresso browns, olive greens and muted terracotta are replacing the all-grey palette, while deep, saturated rooms are being used deliberately: a library in oxblood, a dining room in forest green. The trick is restraint — one strong gesture per room, never three.',
      'Sustainability has moved from talking point to specification. Reclaimed timber, natural stone, lime plaster and low-VOC finishes are now the default in our studio, and clients increasingly ask where every material comes from. Craft is the new luxury: handmade tiles, hand-stitched leather, furniture built to be reupholstered, not replaced.',
      'Finally, technology is disappearing. The best smart homes of 2026 hide their intelligence — lighting scenes on a single brass keypad, speakers concealed behind linen, climate that simply works. The home feels analog; the engineering is invisible.',
    ],
  },
  {
    title: 'Creating a Beautiful Minimalist Home',
    category: 'Guides',
    date: '9 December 2026',
    readTime: '5 min read',
    img: u('1616628188859-7a11abb6fcc9'),
    excerpt:
      'Minimalism is not about owning less — it is about choosing better. A practical guide to calm, uncluttered rooms that still feel warm.',
    learn: 'What you’ll learn: the 4-step edit that makes a room calm without making it cold.',
    body: [
      'A beautiful minimalist home begins with an honest edit. Before buying anything new, remove what does not serve the room. Most living rooms we visit hold about a third more furniture than they need — and the space only starts to breathe once it is gone.',
      'Then build warmth back in through texture, not objects. A single room can hold lime plaster, oak, linen, wool and stone without feeling busy, because the palette stays quiet. Keep to three or four materials and repeat them through the house; repetition is what makes a home feel composed rather than decorated.',
      'Storage is the quiet hero of minimalism. Closed joinery, a well-planned pantry, a bench with a lift-up seat — every object needs a home, or it ends up on a surface. Plan storage before you plan furniture.',
      'Finally, leave room for life. A minimalist home is not a showroom. Keep one surface intentionally empty, one wall for art you love, and space for the objects that tell your story. Restraint with soul — that is the whole secret.',
    ],
  },
  {
    title: 'How Lighting Transforms Your Interiors',
    category: 'Design Notes',
    date: '28 November 2026',
    readTime: '7 min read',
    img: u('1513506003901-1e6a229e2d15'),
    excerpt:
      'The same room, lit three ways, is three different rooms. Why layered lighting matters more than any single piece of furniture.',
    learn: 'What you’ll learn: the 3-layer lighting plan we use in every home.',
    body: [
      'Ask any designer what single change transforms a room most, and most will say the same thing: light. Not a new sofa, not a new rug — light. A room with one ceiling fixture feels flat no matter how much you spend on furniture. The same room with five considered light sources feels alive.',
      'We design in layers. Ambient light gives the room its base — usually warm, dimmable and indirect, bouncing off ceilings rather than glaring down. Task light serves a purpose: a reading lamp, under-cabinet strips, a pendant over the dining table. Accent light creates drama: a picture light, a wash across stone, a glow inside a shelf.',
      'Colour temperature matters as much as brightness. We specify 2700K warm white for living spaces, slightly cooler in kitchens and studies, and every circuit on a dimmer. A room that can shift from bright morning to candlelit evening is a room that works all day.',
      'And never forget the daylight. Sheer linen, mirrors placed with intent, and furniture kept low near windows all let the sun do the work. The best lighting design starts with the sun — everything else is the evening shift.',
    ],
  },
];

export const BUDGETS = [
  'Under ₹5 Lakhs',
  '₹5 – ₹15 Lakhs',
  '₹15 – ₹30 Lakhs',
  '₹30 – ₹60 Lakhs',
  'Above ₹60 Lakhs',
];

export const CONTACT_INFO = {
  address: '21, Crescent Court, Nungambakkam High Road, Chennai, Tamil Nadu 600034',
  phone: '+91 98400 12345',
  email: 'hello@maisonaurelia.in',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM',
};

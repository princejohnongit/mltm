/**
 * Centralized Content & Configuration for Moolamattom Website
 * -----------------------------------------------------------
 * Update copy, image paths, landmarks, facts, and gallery entries
 * in this single module without touching component markup.
 */

export const SITE_META = {
  townName: 'Moolamattom',
  malayalamSubtitle: 'മൂലമറ്റം · Idukki, Kerala',
  pinCode: '685589',
  district: 'Idukki',
  taluk: 'Thodupuzha',
  panchayat: 'Arakulam Gram Panchayat',
  state: 'Kerala, India',
  coordinates: {
    lat: 9.7875,
    lng: 76.851,
    label: '9°47′N 76°51′E',
  },
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST (UTC +05:30)',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'getting-there', label: 'Getting There' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'community', label: 'Community' },
];

export const HERO_CONTENT = {
  eyebrow: 'Idukki District · Western Ghats · PIN 685589',
  headline: 'Where Misty Hills Meet Living Water',
  subtitle:
    'Nestled along the forested foothills of Nadukani just 22 km from Thodupuzha, Moolamattom blends quiet monsoon greenery, clean river valleys, and India’s iconic 780 MW underground hydroelectric powerhouse.',
  image: '/images/hero-moolamattom.jpg',
  imageAlt:
    'Misty green hills of the Western Ghats overlooking the peaceful Moolamattom river valley at dawn',
  ctaButtons: [
    { label: 'Explore Highlights', href: '#highlights', variant: 'water' },
    { label: 'Getting There', href: '#getting-there', variant: 'glass' },
    { label: 'Local Info', href: '#about', variant: 'ghost-light' },
  ],
  metrics: [
    { label: 'Postal PIN', value: '685589' },
    { label: 'Underground Hydro', value: '780 MW' },
    { label: 'From Thodupuzha', value: '~22 km' },
    { label: 'Foothills', value: 'Nadukani Ridge' },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: 'About Moolamattom',
  title: 'A Tranquil Foothill Town Anchored by Granite Hills & Clean Water',
  lead:
    'Located in Arakulam Gram Panchayat of Thodupuzha Taluk in Kerala’s Idukki district, Moolamattom sits right where the midlands gently rise into the steep emerald slopes of the Western Ghats.',
  paragraphs: [
    'About 22 km southeast of Thodupuzha along State Highway 33, the town rests at the immediate foothills of Nadukani hill. Morning mist drifts down through rubber groves, spice gardens, and wild bamboo stands before clear mountain currents wind west toward the Thodupuzha river.',
    'Though peaceful and unhurried on the surface, Moolamattom holds a remarkable engineering legacy beneath its granite peaks: the underground powerhouse of the Idukki Hydroelectric Project, which quietly transforms high-reservoir mountain water into clean energy for Kerala.',
  ],
  image: '/images/about-nadukani.jpg',
  imageAlt:
    'Scenic misty slopes and tropical tree canopy in the Nadukani foothills above Moolamattom',
  imageBadge: '9°47′N 76°51′E · Foothills of Nadukani',
  pillars: [
    {
      id: 'setting',
      title: 'Nadukani Foothills',
      detail:
        'Steep forested Western Ghats ridges shield the valley, shaping cool mornings and lush green canopies year-round.',
    },
    {
      id: 'gateway',
      title: '22 km from Thodupuzha',
      detail:
        'Easily reached via the scenic SH 33 valley corridor linking lowland markets with Idukki’s highland plateaus.',
    },
    {
      id: 'seasons',
      title: 'Monsoon to Mist',
      detail:
        'Dramatic monsoon greenery (Jun–Sep), crisp misty mornings (Oct–Feb), and shaded riverbanks during summer months.',
    },
  ],
};

export const HIGHLIGHTS_CONTENT = {
  eyebrow: 'Highlights & Landmarks',
  title: 'Engineering Wonder & Western Ghats Scenery',
  subtitle:
    'From deep subterranean hydro turbines to mist-swept hill ridges and gentle river corridors, discover what defines Moolamattom and its immediate surroundings.',
  categories: ['All', 'Hydro & Engineering', 'Hills & Vistas', 'River & Nature'],
  items: [
    {
      id: 'hydro-station',
      category: 'Hydro & Engineering',
      badge: '780 MW Underground Station',
      title: 'Moolamattom Hydro Power Station',
      summary:
        'India’s largest underground hydroelectric powerhouse—six 130 MW Pelton-turbine generators carved deep beneath the Nadukani hills.',
      details:
        'Operated by the Kerala State Electricity Board (KSEB) as the heart of the Idukki Hydroelectric Project, high-pressure water travels from the Idukki, Cheruthoni, and Kulamavu reservoirs through subterranean tunnels and penstocks before discharging into the Thodupuzha river.',
      distance: 'Central Moolamattom',
      accessNote: 'Restricted KSEB industrial facility; advance official permission required for interior visits.',
      image: '/images/landmark-hydro.jpg',
      imageAlt:
        'Clean turquoise hydroelectric tailrace water flowing beside forested granite terrain in Kerala',
      featured: true,
    },
    {
      id: 'nadukani-hills',
      category: 'Hills & Vistas',
      badge: 'Highland Ridge · ~14 km',
      title: 'Nadukani Hills & Pavilion',
      summary:
        'A mist-wrapped climb rising directly behind Moolamattom with sweeping views across forested Idukki ridges and valleys.',
      details:
        'Sitting roughly 14 km uphill along the winding ghat road toward Kulamavu and Idukki, the Nadukani Pavilion offers wide valley panoramas, cool mountain winds, and thick monsoon cloud cover.',
      distance: '~14 km uphill (25–30 min)',
      accessNote: 'Open roadside viewpoint; morning and late afternoon bring the clearest light.',
      image: '/images/gallery-malankara.jpg',
      imageAlt: 'Misty morning ridges and lakeside hillside flora near Nadukani and Kudayathoor',
      featured: false,
    },
    {
      id: 'thodupuzha-river',
      category: 'River & Nature',
      badge: 'Clean River Corridor',
      title: 'Thodupuzha River & Tailrace Banks',
      summary:
        'Clear cool tailrace and mountain waters winding past smooth granite boulders, coconut palms, and riverside greenery.',
      details:
        'Tailwaters emerging from Moolamattom feed the Thodupuzha River—a major tributary of the Muvattupuzha River—sustaining fertile valley groves and flowing downstream toward Malankara Reservoir (~15 km).',
      distance: 'Valley Floor – 15 km to Malankara',
      accessNote: 'Water levels vary with powerhouse discharge schedules; enjoy from safe banks.',
      image: '/images/landmark-river.jpg',
      imageAlt:
        'Crystal-clear Thodupuzha river water bordered by coconut palms and forested riverbanks',
      featured: false,
    },
    {
      id: 'ilaveezhapoonchira',
      category: 'Hills & Vistas',
      badge: 'Nearby Meadow · ~21 km',
      title: 'Ilaveezhapoonchira Valley',
      summary:
        'A dramatic high-altitude meadow framed by three rounded hills, celebrated for sunrise mist and unbroken Western Ghats horizons.',
      details:
        'Accessible via Kanjar just beyond Moolamattom, this quiet treeless basin sits roughly 3,200 feet above sea level and turns lush emerald after the first monsoon showers.',
      distance: '~21 km via Kanjar',
      accessNote: 'Final stretch is steep; high-clearance vehicles or local jeeps recommended in rain.',
      image: '/images/gallery-vista.jpg',
      imageAlt: 'Misty monsoon clouds over Ilaveezhapoonchira ridge looking down on valley waters',
      imageAlt: 'Lush monsoon forest foliage and cool mountain stream in the Western Ghats',
      featured: false,
    },
  ],
};

export const QUICK_FACTS = [
  {
    id: 'pin',
    label: 'PIN Code',
    value: '685589',
    note: 'Moolamattom Sub Post Office, Idukki',
  },
  {
    id: 'timezone',
    label: 'Local Time (IST)',
    value: 'UTC +05:30',
    note: 'Asia/Kolkata · Live local clock',
    isLiveClock: true,
  },
  {
    id: 'gateway',
    label: 'Nearest Town Hub',
    value: 'Thodupuzha · 22 km',
    note: '25–30 min drive via SH 33',
  },
  {
    id: 'admin',
    label: 'Administration',
    value: 'Idukki District',
    note: 'Arakulam Panchayat · Thodupuzha Taluk',
  },
];

export const TRAVEL_MODES = [
  {
    id: 'road',
    mode: 'By Road (SH 33)',
    summary: 'Primary gateway via Thodupuzha (~22 km)',
    description:
      'Well-paved State Highway 33 links Thodupuzha directly to Moolamattom via Muttom and Kanjar, continuing uphill past Nadukani toward Kulamavu and Idukki. Frequent KSRTC and private buses run throughout the day.',
  },
  {
    id: 'rail',
    mode: 'Nearest Railheads',
    summary: 'Kottayam (~63 km) & Ernakulam (~78 km)',
    description:
      'Kottayam Railway Station (via Pala and Thodupuzha) offers the closest major rail connection, while Ernakulam Junction / Town stations provide nationwide express connectivity.',
  },
  {
    id: 'air',
    mode: 'Nearest Airport',
    summary: 'Cochin International Airport (COK · ~80 km)',
    description:
      'About a 2 to 2.5 hour scenic drive southeast through Muvattupuzha and Thodupuzha brings travelers from Cochin International Airport right into the Moolamattom valley.',
  },
];

export const MAP_WAYPOINTS = [
  {
    id: 'moolamattom',
    name: 'Moolamattom Town',
    category: 'Center · PIN 685589',
    x: 56,
    y: 55,
    distance: '0 km (Base)',
    driveTime: 'Town Hub',
    elevation: '~60 m valley floor',
    description:
      'Quiet town center in Arakulam Panchayat along SH 33, surrounded by spice gardens, schools, and local shops.',
  },
  {
    id: 'powerhouse',
    name: '780 MW Hydro Powerhouse',
    category: 'Engineering Landmark',
    x: 68,
    y: 48,
    distance: '~2 km from town',
    driveTime: '5 min',
    elevation: 'Underground granite cavern',
    description:
      'KSEB’s underground powerhouse inside the Nadukani hill massif, housing six 130 MW Pelton turbine units.',
  },
  {
    id: 'nadukani',
    name: 'Nadukani Hill & Pavilion',
    category: 'Scenic Ridge',
    x: 82,
    y: 28,
    distance: '~14 km uphill',
    driveTime: '25–30 min',
    elevation: '~750+ m ghat ridge',
    description:
      'Breezy hillside viewpoint along the ghat climb toward Kulamavu with panoramic valley views across Idukki.',
  },
  {
    id: 'river',
    name: 'Malankara & River Corridor',
    category: 'Water & Reservoir',
    x: 34,
    y: 59,
    distance: '~15 km downstream',
    driveTime: '22 min',
    elevation: 'River basin',
    description:
      'Thodupuzha River receives Moolamattom tailrace water and widens into the tranquil Malankara Reservoir.',
  },
  {
    id: 'ilaveezhapoonchira',
    name: 'Ilaveezhapoonchira',
    category: 'Highland Meadow',
    x: 44,
    y: 25,
    distance: '~21 km via Kanjar',
    driveTime: '45 min',
    elevation: '~975 m meadow',
    description:
      'Mist-covered mountain valley reached via the Kanjar turnoff, famous for dramatic monsoons and sunrises.',
  },
  {
    id: 'thodupuzha',
    name: 'Thodupuzha',
    category: 'Gateway Town',
    x: 15,
    y: 66,
    distance: '~22 km NW via SH 33',
    driveTime: '25–30 min',
    elevation: 'Midland hub',
    description:
      'Nearest major town for regional buses, markets, hospitals, and road links toward Kochi and Kottayam.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Dawn Mist Over Moolamattom Valley',
    location: 'Moolamattom Foothills',
    category: 'Hills & Mist',
    image: '/images/hero-moolamattom.jpg',
    caption:
      'Low morning mist drifting above lush canopy layers and the gentle river valley at first light.',
    span: 'wide',
  },
  {
    id: 'g2',
    title: 'Nadukani Forested Ascent',
    location: 'SH 33 Ghat Foothills',
    category: 'Hills & Mist',
    image: '/images/about-nadukani.jpg',
    caption:
      'Spice plantations, wet monsoon ferns, and tall shade trees climbing toward the Nadukani ridge.',
    span: 'normal',
  },
  {
    id: 'g3',
    title: 'Clean Hydro Tailrace Waters',
    location: 'Powerhouse Valley Outlet',
    category: 'Water & Power',
    image: '/images/landmark-hydro.jpg',
    caption:
      'Turquoise mountain water emerging smoothly into granite-framed basins surrounded by tropical forest.',
    span: 'normal',
  },
  {
    id: 'g4',
    title: 'Thodupuzha River Calm',
    location: 'Downstream Riverbanks · CC BY-SA 4.0 (Rainer Halama)',
    category: 'Water & Power',
    image: '/images/landmark-river.jpg',
    caption:
      'Clear flowing Thodupuzha River waters flanked by coconut palms and lush riverbank trees.',
    span: 'normal',
  },
  {
    id: 'g5',
    title: 'Monsoon Canopy & Reservoir Shore',
    location: 'Malankara Basin · CC BY-SA 4.0 (Timothy A. Gonsalves)',
    category: 'Monsoon Green',
    image: '/images/gallery-monsoon.jpg',
    caption:
      'Broadleaf monsoon shoreline greenery framing quiet reservoir waters fed by Moolamattom tailrace flows.',
    span: 'normal',
  },
  {
    id: 'g6',
    title: 'Highland Clouds Over the Valley',
    location: 'Ilaveezhapoonchira Ridge · CC BY-SA 4.0 (Vis M)',
    category: 'Hills & Mist',
    image: '/images/gallery-vista.jpg',
    caption:
      'Dense monsoon cloud banks drifting over green hill pastures above the winding Malankara & Moolamattom valley.',
    span: 'wide',
  },
];

export const COMMUNITY_NOTES = [
  {
    title: 'Visitor & Nature Etiquette',
    body: 'Carry reusable water bottles and leave riverbanks and hill viewpoints plastic-free so local streams stay crystal clear.',
  },
  {
    title: 'Hydro Facility Access',
    body: 'The 780 MW underground powerhouse is a high-security KSEB installation; check official KSEB / Idukki tourism notices before planning a tour.',
  },
  {
    title: 'Monsoon Road Care',
    body: 'From June to September, dense hill mist rolls quickly across the Nadukani ghat bends—allow extra travel time and use low-beam headlights.',
  },
];

// set NEXT_PUBLIC_SITE_URL on the host, see .env.example
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const company = {
  name: "Algowin",
  line: "Telecom, GIS, BIM and AI solutions.",
  copyright: "© 2026 Algowin",
  // TODO: test inbox, change both to vivekan157@gmail.com before going live
  salesEmail: "akhilkorra100@gmail.com",
  careersEmail: "akhilkorra100@gmail.com",
};

// TODO: placeholders, put the real profile addresses here
export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "X", href: "https://x.com/" },
  { name: "YouTube", href: "https://www.youtube.com/" },
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "Facebook", href: "https://www.facebook.com/" },
] as const;

// pictures: images/home-1.jpg to home-4.jpg
export const businesses = [
  {
    key: "telecom",
    name: "Telecom",
    line: "Wireless and wireline networks, engineered end to end.",
    photo: "Telecom: a street with poles and cables, or a tower site",
    caption:
      "4G / 5G, DAS, RF & Design, As-Builts, ISP, OSP, Permitting and PLA",
  },
  {
    key: "gis",
    name: "GIS",
    line: "Every asset on one accurate map, in its real place.",
    photo: "GIS: a city or land from above",
    caption:
      "Data creation, base maps, spatial analysis, utilities and smart city",
  },
  {
    key: "bim",
    name: "BIM",
    line: "Build it on screen first. Then on site.",
    photo: "BIM: a building under construction",
    caption:
      "3D modeling, disciplines, clash detection, 4D and 5D, scan to BIM",
  },
  {
    key: "ai",
    name: "AI Solutions",
    line: "Software for your business, from the first idea to live.",
    photo: "AI Solutions: a person building software on screen",
    caption: "Discover, plan, design, build, test, ship and run",
  },
];

export const manifesto =
  "Every network is built twice. First on paper, then in the ground. We get the first build right, so the second one only happens once.";

export const numbers = [
  { value: "20M+", label: "feet of fiber designed" },
  { value: "150+", label: "municipalities" },
  { value: "20+", label: "US states" },
];

export const facts = [
  {
    value: "20M+",
    label: "Feet designed",
  },
  {
    value: "150+",
    label: "Municipalities",
  },
  {
    value: "20+",
    label: "US states",
  },
  {
    value: "8",
    label: "Permit types",
  },
];

// icon: drawn in a 24 x 24 box
export const stages = [
  {
    name: "Site Acquisition",
    text: "Identify and qualify suitable physical locations for telecom tower, rooftop or small cell infrastructure.",
    chips: ["Tower", "Rooftop", "Small cell"],
    icon: '<path d="M12 21s-6-5.300-6-10a6 6 0 1 1 12 0c0 4.700-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  },
  {
    name: "RF Planning",
    text: "Execute coverage, capacity and frequency planning to meet target network KPIs.",
    chips: ["Coverage", "Capacity", "Frequency"],
    icon: '<circle cx="12" cy="12" r="1.500"/><path d="M8.500 8.500a5 5 0 0 0 0 7M15.500 8.500a5 5 0 0 1 0 7M5.500 5.500a9 9 0 0 0 0 13M18.500 5.500a9 9 0 0 1 0 13"/>',
  },
  {
    name: "Site Survey",
    text: "Conduct physical site inspections and assess existing structural, power and spatial infrastructure.",
    chips: ["Structural", "Power", "Space"],
    icon: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',
  },
  {
    name: "Network Design",
    text: "Define antenna placement, radio/RRU equipment configuration, and backhaul/fronthaul connectivity.",
    chips: ["Antenna placement", "RRU configuration", "Backhaul / fronthaul"],
    icon: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M11 6.800 6 16.300M13 6.800l5 9.500M7 18h10"/>',
  },
  {
    name: "Construction Drawings",
    text: "Produce full CAD drawing packages, installation plans, Power Verification Audits (PVA) and engineering documentation.",
    chips: ["CAD package", "Installation plans", "PVA"],
    icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
  },
  {
    name: "Optimization",
    text: "Fine-tune post-deployment parameters to improve live network coverage, capacity and performance.",
    chips: ["Coverage", "Capacity", "Performance"],
    icon: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-6"/><circle cx="12" cy="17" r="1"/>',
  },
];

// verb: the short word in "Step 1: capture"
export const pipeline = [
  {
    name: "Field Capture",
    line: "Survey-grade positions from site.",
    verb: "capture",
    tools: [
      {
        name: "Trimble DA2 with TDC6 controller",
        use: "GNSS positions for poles, handholes and site features, captured in the field.",
      },
    ],
  },
  {
    name: "GIS & Mapping",
    line: "Routes, base maps and permit data.",
    verb: "map",
    tools: [
      {
        name: "ArcGIS",
        use: "Route mapping, base maps and right-of-way data for permits.",
      },
      {
        name: "QGIS",
        use: "Open-format GIS for route and parcel data.",
      },
      {
        name: "Google Earth Pro",
        use: "Desktop route reconnaissance before anyone drives the route.",
      },
    ],
  },
  {
    name: "Structural Analysis",
    line: "Pole loading and make-ready.",
    verb: "analyze",
    tools: [
      {
        name: "O-Calc Pro",
        use: "Pole Loading Analysis and make-ready engineering.",
      },
    ],
  },
  {
    name: "CAD & Drafting",
    line: "Drawings and construction packages.",
    verb: "draft",
    tools: [
      {
        name: "AutoCAD",
        use: "Construction drawings, permit sheets and as-builts.",
      },
      {
        name: "MicroStation",
        use: "Drawing sets for clients who work to MicroStation standards.",
      },
      {
        name: "Autodesk Civil 3D",
        use: "Duct, conduit and trench design.",
      },
      {
        name: "Microsoft Visio",
        use: "Rack layouts, patching and connectivity diagrams.",
      },
    ],
  },
];

// pictures: images/tech-1.jpg and tech-2.jpg
export const products = [
  {
    key: "telecom",
    name: "ALGO Telecom",
    line: "Our technology for wireless and wireline design work.",
    photo: "ALGO Telecom: the product on screen, a route design",
    caption:
      "4G / 5G, DAS, RF & Design, As-Builts, ISP, OSP, Permitting and PLA",
  },
  {
    key: "gis",
    name: "ALGO GIS",
    line: "Our technology for mapping routes, assets and permits.",
    photo: "ALGO GIS: the product on screen, a map with assets",
    caption: "Routes, assets and permits",
  },
];

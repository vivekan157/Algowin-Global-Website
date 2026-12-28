// set NEXT_PUBLIC_SITE_URL on the host, see .env.example
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const company = {
  name: "Algowin",
  line: "Telecom, GIS, BIM and AI solutions.",
  copyright: "© 2026 Algowin",
  // the inbox that receives both forms: set MAIL_TO on the host
  salesEmail: process.env.MAIL_TO ?? "",
  careersEmail: process.env.MAIL_TO ?? "",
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

// shown on the ALGO GIS page
export const facts = [
  { value: "150+", label: "Municipalities" },
  { value: "20+", label: "US states" },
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

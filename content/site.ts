// set NEXT_PUBLIC_SITE_URL on the host, see .env.example
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const company = {
  name: "Algowin",
  line: "Telecom, GIS, BIM and AI solutions.",
  copyright: "© 2027 Algowin",
  // receives both forms: set MAIL_TO on the host
  inbox: process.env.MAIL_TO ?? "",
};

// TODO: placeholders, put the real profile addresses here
export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "X", href: "https://x.com/" },
  { name: "YouTube", href: "https://www.youtube.com/" },
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "Facebook", href: "https://www.facebook.com/" },
] as const;

const telecomServices =
  "4G / 5G, DAS, RF & Design, SAED & As-Builts, ISP, OSP, Permitting and PLA";

// pictures: images/home/<key>.webp
export const businesses = [
  {
    key: "telecom",
    name: "Telecom",
    line: "Wireless and wireline networks, engineered end to end.",
    photo: "Antennas on a rooftop tower above the San Francisco skyline",
    caption: telecomServices,
  },
  {
    key: "gis",
    name: "GIS",
    line: "Every asset on one accurate map, in its real place.",
    photo: "A city center and its streets, seen from above",
    caption:
      "Data creation, base maps, spatial analysis, utilities and smart city",
  },
  {
    key: "bim",
    name: "BIM",
    line: "Build it on screen first. Then on site.",
    photo: "A tall building under construction between two cranes",
    caption:
      "3D modeling, disciplines, clash detection, 4D and 5D, scan to BIM",
  },
  {
    key: "ai",
    name: "AI Solutions",
    line: "Software and AI, built around your business.",
    photo: "A developer compares an app on a phone and on a screen",
    caption:
      "Custom software, machine learning, automation, cloud, mobile apps and games",
  },
];

// the picture at the top of Book a demo, also in the demo block at the end of other pages
export const demoPhoto = {
  file: "demo/top",
  alt: "A presenter shows Algowin on a wall screen to seven people at a meeting table",
};

// the steps of a project and the tools used in each
export const pipeline = [
  { name: "Field Capture", tools: ["Trimble DA2 with TDC6 controller"] },
  { name: "GIS & Mapping", tools: ["ArcGIS", "QGIS", "Google Earth Pro"] },
  { name: "Structural Analysis", tools: ["O-Calc Pro"] },
  {
    name: "CAD & Drafting",
    tools: ["AutoCAD", "MicroStation", "Autodesk Civil 3D", "Microsoft Visio"],
  },
];

// pictures: images/technology/<key>.webp
export const products = [
  {
    key: "telecom",
    name: "ALGO Telecom",
    line: "Our technology for wireless and wireline design work.",
    photo: "A street map on a computer screen, beside an old paper plan",
    caption: telecomServices,
  },
  {
    key: "gis",
    name: "ALGO GIS",
    line: "Our technology for mapping routes, assets and permits.",
    photo: "A city map with four busy areas marked, on a computer screen",
    caption: "Routes, assets and permits",
  },
];

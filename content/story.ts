// Positions (stops, turns, from, to) match the camera path in public/story/story3d.js: change them together.
// All figures on the panels are examples, not client results.

// from, to: while the picture shows it, the chip is lit. Without them it never lights up
type Chip = { label: string; href?: string; from?: number; to?: number };

type Step = {
  topic: string; // steps with the same topic share one word in the side list
  label: string;
  text: string;
  chips: Chip[];
  button: { label: string; href: string; primary?: boolean };
};

// bar: percent filled. key: the label on the picture this row belongs to.
type Card = {
  from: number;
  to: number;
  title: string;
  figure: string;
  line: string;
  drawing: { viewBox: string; svg: string } | { pass: string };
  rows: { name: string; value: string; bar?: number; key?: string }[];
};

// side: a class of .asset in components/Story.css. Same order as PIN in public/story/story3d.js.
export type Asset = {
  from: number;
  to: number;
  side: string;
  name: string;
  line: string;
  drawing: string; // inside of a 46 x 46 svg
  rows: { name: string; value: string }[];
  extra:
    | { kind: "condition"; percent: number }
    | { kind: "scale"; low: string; high: string; colors: string }
    | { kind: "states"; items: string[] }
    | {
        kind: "schedule";
        bars: { name: string; start: number; length: number; color: string }[];
      };
};

export const steps: Step[] = [
  {
    topic: "GIS",
    label: "GIS: base mapping",
    text: "Every project starts from above. Poles, parcels and routes are mapped first, so design starts from what is really there.",
    chips: [
      { label: "Mapped routes", from: -1, to: -0.36 },
      { label: "Located assets", from: -0.36, to: 0.03 },
      { label: "Layered data", from: 0.03, to: 0.16 },
    ],
    button: { label: "Explore GIS →", href: "/gis" },
  },
  {
    topic: "GIS",
    label: "GIS: LiDAR survey",
    text: "A car with a laser scanner measures the whole street in one drive. Every pole, sign, signal and crosswalk is found, measured and recorded.",
    chips: [
      { label: "Point cloud", from: 0.16, to: 0.385 },
      { label: "Asset detection", from: 0.385, to: 0.75 },
    ],
    button: { label: "Explore GIS →", href: "/gis" },
  },
  {
    topic: "Telecom",
    label: "Telecom: pole loading",
    text: "Every pole is checked for wind, wire tension and equipment before it carries new fiber.",
    chips: [
      { label: "ISP", href: "/telecom#isp" },
      { label: "OSP", href: "/telecom#fiber" },
      { label: "PLA", from: 0.75, to: 1.12, href: "/telecom#pla" },
      { label: "Permitting", href: "/telecom#row" },
    ],
    button: { label: "Explore Telecom →", href: "/telecom" },
  },
  {
    topic: "Telecom",
    label: "Telecom: fiber",
    text: "The fiber route is designed end to end, from the central office to the home, on poles and underground.",
    chips: [
      { label: "ISP", href: "/telecom#isp" },
      { label: "OSP", from: 1.12, to: 1.6, href: "/telecom#fiber" },
      { label: "PLA", href: "/telecom#pla" },
      { label: "Permitting", from: 1.19, to: 1.335, href: "/telecom#row" },
    ],
    button: { label: "Explore Telecom →", href: "/telecom" },
  },
  {
    topic: "Telecom",
    label: "Telecom: wireless",
    text: "Antenna heights, directions and coverage are planned sector by sector, down to the small cell.",
    chips: [
      {
        label: "4G / 5G Network Design",
        from: 1.6,
        to: 2,
        href: "/telecom#wireless",
      },
      { label: "DAS", href: "/telecom#das" },
      { label: "RF & Design", from: 2, to: 2.5, href: "/telecom#rf" },
      { label: "SAED & As-Builts", href: "/telecom#ae" },
    ],
    button: { label: "Explore Telecom →", href: "/telecom" },
  },
  {
    topic: "BIM",
    label: "BIM",
    text: "One 3D model of the building, checked before anything is built. Problems are fixed on screen, not on site.",
    chips: [
      { label: "Schedule", from: 2.58, to: 2.745 },
      { label: "Structure", from: 2.785, to: 2.895 },
      { label: "Clashes", from: 3.13, to: 3.232 },
      { label: "Indoor signal", from: 3.272, to: 3.34 },
      { label: "Sunlight", from: 3.6, to: 3.71 },
    ],
    button: { label: "Explore BIM →", href: "/bim" },
  },
  {
    topic: "AI Solutions",
    label: "AI Solutions",
    text: "Custom software, AI, automation, cloud and mobile apps, built around your business by our people and AI agents.",
    chips: [
      { label: "Custom Software", from: 3.84, to: 3.955, href: "/ai#software" },
      {
        label: "AI & Machine Learning",
        from: 3.955,
        to: 4.07,
        href: "/ai#machine-learning",
      },
      { label: "Automation", from: 4.07, to: 4.185, href: "/ai#automation" },
      { label: "Cloud Applications", from: 4.185, to: 4.3, href: "/ai#cloud" },
      {
        label: "Mobile Apps & Games",
        from: 4.3,
        to: 4.415,
        href: "/ai#mobile",
      },
    ],
    button: { label: "Explore AI Solutions →", href: "/ai" },
  },
  {
    topic: "Global reach",
    label: "Global reach",
    text: "From the United States to Europe, India and Australia.",
    chips: [],
    button: { label: "Book a demo", href: "/demo", primary: true },
  },
];

// scroll position of each step, and where the next one begins
export const stops = [-1, 0.4, 1, 1.27, 2, 2.68, 4.15, 5];
export const turns = [0.16, 0.75, 1.12, 1.6, 2.5, 3.74, 4.5];
console.assert(
  stops.length === steps.length &&
    stops.every(
      (p, i) =>
        (i < 1 || p >= turns[i - 1]) && (i >= turns.length || p < turns[i]),
    ),
  "story: a step lies outside its own range",
);
console.assert(
  steps.every((step, i) =>
    step.chips.every(
      ({ from, to }) =>
        from === undefined ||
        (from >= (turns[i - 1] ?? -1) && to! > from && to! <= turns[i]),
    ),
  ),
  "story: a chip is lit outside its own step",
);

export const topics = steps.reduce<{ name: string; steps: number[] }[]>(
  (list, step, i) => {
    const topic = list.find((t) => t.name === step.topic);
    if (topic) topic.steps.push(i);
    else list.push({ name: step.topic, steps: [i] });
    return list;
  },
  [],
);

// the titles of the five screens in the AI hall, in the order of the AI chips above
export const agents = [
  "Custom software",
  "Machine learning",
  "Automation",
  "Cloud",
  "Mobile apps",
];

export const cards: Card[] = [
  {
    from: 0.86,
    to: 1.09,
    title: "Pole load analysis",
    figure: "72%",
    line: "of the pole’s strength in use",
    drawing: { pass: "Status: Pass" },
    rows: [
      { name: "Pole height", value: "40 ft", key: "h" },
      { name: "Embedment depth", value: "6.5 ft" },
      { name: "Class / material", value: "1, Southern pine" },
      { name: "Wind speed", value: "90 mph", key: "w" },
      { name: "Wind load", value: "420 lb", key: "w" },
      { name: "Conductor tension", value: "450 lb each", key: "t" },
      { name: "Span length", value: "180 ft" },
      { name: "Crossarm load", value: "350 lb" },
      { name: "Transformer load", value: "220 lb", key: "x" },
      { name: "Fiber cable load", value: "85 lb", key: "f" },
      { name: "Fiber attached at", value: "20.0 ft", key: "f" },
      { name: "Guy wire tension", value: "950 lb", key: "g" },
      { name: "Moment at ground", value: "29,600 lb‑ft", key: "m" },
      { name: "Safety factor", value: "1.50 (needs 1.33)" },
    ],
  },
  {
    from: 1.19,
    to: 1.335,
    title: "Underground fiber",
    figure: "36 in",
    line: "of cover above the ducts",
    drawing: {
      viewBox: "0 0 250 104",
      svg: `<g fill="none" stroke="var(--line)"><path d="M0 12H250M0 26H250M0 58H250"/></g><path d="M0 12H250" stroke="var(--txt)"/><path d="M92 38H158" stroke="#f07a1c" stroke-width="2" stroke-dasharray="6 4"/><g fill="none" stroke="#f07a1c" stroke-width="2"><circle cx="115" cy="68" r="8"/><circle cx="135" cy="68" r="8"/><circle cx="115" cy="88" r="8"/><circle cx="135" cy="88" r="8"/></g><circle cx="115" cy="68" r="4" fill="var(--accent)"/><circle cx="38" cy="82" r="11" fill="none" stroke="#3b82f6" stroke-width="2"/><circle cx="66" cy="70" r="6" fill="none" stroke="#e0b400" stroke-width="2"/><circle cx="206" cy="62" r="6" fill="none" stroke="#e04444" stroke-width="2"/><path d="M178 14V58M174 18L178 13L182 18M174 54L178 59L182 54" fill="none" stroke="var(--mut)"/>`,
    },
    rows: [
      { name: "Ducts", value: "4, one in use" },
      { name: "Water, gas, power", value: "Located" },
      { name: "Crossings checked", value: "3 of 3" },
    ],
  },
  {
    from: 1.37,
    to: 1.485,
    title: "Optical fiber",
    figure: "144",
    line: "fibers in one cable",
    drawing: {
      viewBox: "0 0 250 116",
      svg: `<circle cx="125" cy="58" r="54" fill="#1b1b1d" stroke="var(--mut)"/><circle cx="125" cy="58" r="46" fill="none" stroke="#aab0b9" stroke-width="4" stroke-dasharray="3 2"/><circle cx="125" cy="58" r="41" fill="var(--card)"/><circle cx="125" cy="58" r="10" fill="#aab0b9"/><circle cx="125.0" cy="29.0" r="7" fill="#1f5fd0"/><circle cx="139.5" cy="32.9" r="7" fill="#f07a1c"/><circle cx="150.1" cy="43.5" r="7" fill="#1f9a4c"/><circle cx="154.0" cy="58.0" r="7" fill="#7a4a26"/><circle cx="150.1" cy="72.5" r="7" fill="#7f8a96"/><circle cx="139.5" cy="83.1" r="7" fill="#eef0f2"/><circle cx="125.0" cy="87.0" r="7" fill="#d42a2a"/><circle cx="110.5" cy="83.1" r="7" fill="#2a2a2d"/><circle cx="99.9" cy="72.5" r="7" fill="#f2c81e"/><circle cx="96.0" cy="58.0" r="7" fill="#7a3fb0"/><circle cx="99.9" cy="43.5" r="7" fill="#f0899f"/><circle cx="110.5" cy="32.9" r="7" fill="#3fc8d8"/>`,
    },
    rows: [
      { name: "Build", value: "12 tubes × 12 fibers" },
      { name: "Color code", value: "TIA-598" },
      { name: "Protection", value: "Steel armor, jacket" },
    ],
  },
  {
    from: 1.8,
    to: 2.3,
    title: "4G / 5G network",
    figure: "3 sectors",
    line: "planned from one tower",
    drawing: {
      viewBox: "0 0 250 118",
      svg: `<g fill="none" stroke="var(--line)"><circle cx="125" cy="62" r="18"/><circle cx="125" cy="62" r="36"/><circle cx="125" cy="62" r="54"/></g><path transform="rotate(20 125 62)" d="M125 62C108 44 108 18 125 8C142 18 142 44 125 62" fill="var(--accent)" fill-opacity=".22" stroke="var(--accent)"/><path transform="rotate(140 125 62)" d="M125 62C108 44 108 18 125 8C142 18 142 44 125 62" fill="var(--accent)" fill-opacity=".22" stroke="var(--accent)"/><path transform="rotate(260 125 62)" d="M125 62C108 44 108 18 125 8C142 18 142 44 125 62" fill="var(--accent)" fill-opacity=".22" stroke="var(--accent)"/><circle cx="125" cy="62" r="3" fill="var(--txt)"/>`,
    },
    rows: [
      { name: "Directions", value: "20°, 140°, 260°" },
      { name: "4G LTE", value: "Wide coverage", bar: 92 },
      { name: "5G beams", value: "Aimed at users", bar: 64 },
      { name: "5G small cells", value: "Busy streets", bar: 30 },
    ],
  },
];

// four scan panels, then the five building checks (same order as the BIM chips)
export const assets: Asset[] = [
  {
    from: 0.385,
    to: 0.475,
    side: "s",
    name: "Utility pole",
    line: "UP-2207",
    drawing: `<path d="M23 4v39" stroke="#b98a58" stroke-width="3.5"/><path d="M9 11h28" stroke="#b98a58" stroke-width="3"/><path d="M12 9V5M34 9V5M18 9V5M28 9V5" stroke="#dfe8f5" stroke-width="2.500"/><rect x="27" y="17" width="8" height="12" rx="2" fill="#8f9bab" stroke="none"/><path d="M2 21c8 3 14 3 21 1 8 3 15 2 21-1" stroke="var(--accent)"/>`,
    rows: [
      { name: "Location", value: "37.7512° N, 122.4021° W" },
      { name: "Height", value: "40 ft" },
      { name: "Equipment", value: "Transformer" },
    ],
    extra: { kind: "condition", percent: 88 },
  },
  {
    from: 0.385,
    to: 0.475,
    side: "s b",
    name: "Speed limit sign",
    line: "SG-0418",
    drawing: `<g stroke="none"><rect x="6" y="1" width="34" height="44" rx="3" fill="#fff"/><rect x="7.800" y="2.800" width="30.400" height="40.400" rx="1.800" fill="none" stroke="#111" stroke-width="1.300"/><g fill="#111" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700"><text x="23" y="11.500" font-size="7.400">SPEED</text><text x="23" y="18.800" font-size="7.400">LIMIT</text><text x="23" y="39.500" font-size="25" letter-spacing="-1">35</text></g></g>`,
    rows: [
      { name: "Location", value: "37.7513° N, 122.4024° W" },
      { name: "Type", value: "R2-1, 35 mph" },
      { name: "Size", value: "36 × 48 in" },
    ],
    extra: { kind: "condition", percent: 96 },
  },
  {
    from: 0.535,
    to: 0.65,
    side: "s l",
    name: "Traffic signal",
    line: "TS-0093",
    drawing: `<g stroke="none"><rect x="12" y="1" width="22" height="44" rx="4" fill="#14171c" stroke="#5a6675" stroke-width="1.200"/><circle cx="23" cy="9.500" r="5.200" fill="#ff3b30"/><circle cx="23" cy="23" r="5.200" fill="#ffb300"/><circle cx="23" cy="36.500" r="7" fill="#1fd66b" opacity=".3"/><circle cx="23" cy="36.500" r="5.200" fill="#1fd66b"/></g>`,
    rows: [
      { name: "Location", value: "37.7515° N, 122.4023° W" },
      { name: "Signal heads", value: "3" },
      { name: "Clearance", value: "18 ft" },
    ],
    extra: { kind: "condition", percent: 92 },
  },
  {
    from: 0.535,
    to: 0.65,
    side: "s b up",
    name: "Crosswalk",
    line: "CW-0127",
    drawing: `<g stroke="none"><path d="M10 6h26l9 34H1z" fill="#39424f"/><path d="M12 10h3l-4 26H5zM19 10h3l-1 26h-6zM26 10h3l3 26h-6zM33 10h3l7 26h-6z" fill="#fff"/></g>`,
    rows: [
      { name: "Location", value: "37.7515° N, 122.4022° W" },
      { name: "Marking", value: "Ladder bars" },
      { name: "Length", value: "42 ft" },
    ],
    extra: { kind: "condition", percent: 78 },
  },
  {
    from: 2.58,
    to: 2.745,
    side: "",
    name: "Build schedule",
    line: "Time and quantities",
    drawing: `<path d="M4 41h38" /><path d="M9 41V29h28v12M9 29V18h28v11" stroke="var(--accent)"/><path d="M9 18V7h28v11" stroke-dasharray="3 3"/>`,
    rows: [
      { name: "Building", value: "13 levels, 109,000 ft²" },
      { name: "Time planned", value: "38 weeks" },
      { name: "Concrete", value: "5,100 yd³" },
    ],
    extra: {
      kind: "schedule",
      bars: [
        { name: "Structure", start: 0, length: 45, color: "#5b9dff" },
        { name: "Services", start: 28, length: 42, color: "#ffb547" },
        { name: "Glass", start: 48, length: 34, color: "#35d0ff" },
        { name: "Interior", start: 62, length: 38, color: "#7ddc8a" },
      ],
    },
  },
  {
    from: 2.785,
    to: 2.895,
    side: "",
    name: "Structural check",
    line: "Columns, beams and floors",
    drawing: `<path d="M8 42V6M23 42V6M38 42V6" stroke-width="3" stroke="#f0452a"/><path d="M4 7h38M4 24h38" stroke-width="3" stroke="#f2cc2a"/><path d="M8 7V3M23 7V3M38 7V3" stroke="#5b9dff" stroke-width="3"/>`,
    rows: [
      { name: "Most loaded", value: "Inner columns, ground level" },
      { name: "Strength in use", value: "88%" },
      { name: "Result", value: "Pass" },
      { name: "Office floor load", value: "50 lb/ft²" },
      { name: "Wind", value: "115 mph" },
    ],
    extra: {
      kind: "scale",
      low: "Low load",
      high: "High load",
      colors: "#2a6fe8,#2fc06a,#f2cc2a,#f0452a",
    },
  },
  {
    from: 3.13,
    to: 3.232,
    side: "",
    name: "Clash detection",
    line: "Level 8, clash 014",
    drawing: `<rect x="13" y="4" width="20" height="38" rx="2" stroke="#aeb8c6"/><path d="M2 23h42" stroke="#3b82f6" stroke-width="6"/><circle cx="23" cy="23" r="12" stroke="#ff3b30" stroke-width="2.500"/>`,
    rows: [
      { name: "Problem", value: "Water pipe runs through an air duct" },
      { name: "Overlap", value: "12 in" },
      { name: "Fix", value: "Pipe lowered 26 in" },
    ],
    extra: { kind: "states", items: ["Clash found", "Fixed in the model"] },
  },
  {
    from: 3.272,
    to: 3.34,
    side: "",
    name: "Indoor signal",
    line: "Level 8, 4G / 5G",
    drawing: `<circle cx="23" cy="23" r="4" fill="var(--accent)" stroke="none"/><circle cx="23" cy="23" r="10" stroke="#2fc06a" stroke-width="2.500"/><circle cx="23" cy="23" r="16" stroke="#f2cc2a" stroke-width="2.500"/><circle cx="23" cy="23" r="21" stroke="#f0452a" stroke-width="2"/>`,
    rows: [
      { name: "Covered", value: "98% of the floor" },
      { name: "Antennas", value: "4, in the ceiling" },
      { name: "Weakest spot", value: "−98 dBm" },
    ],
    extra: {
      kind: "scale",
      low: "Weak",
      high: "Strong",
      colors: "#f0452a,#f2cc2a,#2fc06a",
    },
  },
  {
    from: 3.6,
    to: 3.71,
    side: "",
    name: "Sun and energy",
    line: "Glass front",
    drawing: `<circle cx="15" cy="15" r="7" fill="#ffc42e" stroke="none"/><path d="M15 2v3M15 25v3M2 15h3M5.800 5.800l2 2M24.200 5.800l-2 2M5.800 24.200l2-2" stroke="#ffc42e" stroke-width="2.200"/><path d="M28 43V13h15v30M28 23h15M28 33h15M35.500 13v30" stroke="#6fb6ff"/>`,
    rows: [
      { name: "Most sun", value: "Street side, upper levels" },
      { name: "Glass", value: "Low-E" },
      { name: "Cooling saved", value: "14%" },
    ],
    extra: {
      kind: "scale",
      low: "Less sun",
      high: "More sun",
      colors: "#2a6fe8,#2fc06a,#f2cc2a,#f0452a",
    },
  },
];

export const fiberParts = [
  {
    name: "OLT",
    drawing: "M7 3h16v24H7zM7 9h16M7 15h16M7 21h16M11 6h.1M11 12h.1M11 18h.1",
  },
  {
    name: "Feeder cable",
    drawing: "M2 19c8 0 7-8 13-8s5 8 13 8M2 23c8 0 7-8 13-8s5 8 13 8",
  },
  {
    name: "Splice closure",
    drawing:
      "M7 9h16a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3zM10 9v12M15 9v12M20 9v12",
  },
  {
    name: "PLC splitter",
    drawing: "M3 15h8M11 15L24 6M11 15l13-3M11 15l13 3M11 15l13 9",
  },
  {
    name: "Distribution cable",
    drawing: "M15 3v24M8 7h14M10 7v-2M20 7v-2M2 13c8 4 18 4 26 0",
  },
  { name: "FDB / NAP", drawing: "M8 4h14v17H8zM15 21v6M12 9h6M12 13h6" },
  { name: "Drop cable", drawing: "M4 5v22M4 9c8 7 14 7 20 7M24 12v8" },
  { name: "Wall outlet", drawing: "M7 6h16v18H7zM12 13h6v5h-6z" },
  {
    name: "ONT",
    drawing:
      "M4 14h22v9H4zM8 18.500h.1M12 18.500h.1M16 18.500h.1M11 10c2-3 6-3 8 0",
  },
];
export const fiberSections = [
  { name: "Feeder", parts: 2 },
  { name: "Distribution", parts: 3 },
  { name: "Drop", parts: 2 },
  { name: "Subscriber", parts: 2 },
];
// the strip shows between these positions
export const fiberStrip = { from: 1.19, to: 1.5 };

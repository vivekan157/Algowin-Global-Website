// A new service also needs a page file: copy app/telecom/das/page.tsx to app/telecom/<key>/.
export type TelecomService = {
  key: string;
  number: string;
  name: string;
  group: "Wireless" | "Wireline" | null;
  short: string;
  heading: string;
  lead: string;
  intro: { heading: string; text: string };
  facts: { value: string; label: string }[];
  parts: {
    title: string;
    line: string;
    groups: { name: string; items: string[] }[];
  }[];
  tools: string[];
  listPhoto: { file: string; shows: string } | null; // images/<file>.jpg
  workPhoto: { file: string; shows: string }; // images/<file>.jpg
};

export const telecomGroups = [
  {
    name: "Wireless",
    heading: "Designing the radio network.",
    text: "4G and 5G, indoor systems, RF, and the drawings that close a site out.",
  },
  {
    name: "Wireline",
    heading: "Designing the wired network.",
    text: "Inside plant, outside plant, permits and pole loading.",
  },
] as const;

export const telecomServices: TelecomService[] = [
  {
    key: "wireless",
    number: "01",
    name: "4G / 5G Network Design",
    group: "Wireless",
    short:
      "Coverage, capacity and site planning for LTE and 5G NR networks, from macro towers to small cells.",
    heading: "Coverage, engineered *layer by layer.*",
    lead: "From the macro tower to the small cell on a pole: the radio network planned and drawn by one team.",
    intro: {
      heading: "Three layers of radio network design.",
      text: "Macro sites, small cells and the LTE / 5G NR network that ties them together.",
    },
    facts: [
      {
        value: "3",
        label: "Design layers",
      },
      {
        value: "LTE and 5G NR",
        label: "Technologies",
      },
    ],
    parts: [
      {
        title: "Network Design Scope",
        line: "Each layer has its own list.",
        groups: [
          {
            name: "Macro Site Design",
            items: [
              "Cell tower design",
              "Antenna placement, mounting & configuration",
              "Site layout & elevation drawings",
              "Tower structural assessments",
            ],
          },
          {
            name: "Small Cell Design",
            items: [
              "Small cell site planning",
              "Pole & rooftop installations",
              "Targeted coverage improvement",
              "Compact equipment layouts",
            ],
          },
          {
            name: "4G / 5G Network Design",
            items: [
              "LTE & 5G NR planning",
              "Radio antenna configuration",
              "RRU / RRH placement",
              "Capacity & coverage optimization",
            ],
          },
        ],
      },
    ],
    tools: ["AutoCAD", "MicroStation", "ArcGIS", "Google Earth Pro"],
    listPhoto: {
      file: "telecom-1",
      shows: "4G / 5G: a tower or rooftop site with antennas",
    },
    workPhoto: {
      file: "telecom-wireless-work",
      shows: "4G / 5G: a coverage plan or a site drawing",
    },
  },
  {
    key: "das",
    number: "02",
    name: "DAS",
    group: "Wireless",
    short:
      "Distributed antenna systems that bring reliable coverage into stadiums, airports and large buildings.",
    heading: "Coverage that follows people *indoors.*",
    lead: "Distributed Antenna Systems for stadiums, airports and commercial buildings, where the outdoor signal does not reach.",
    intro: {
      heading: "Indoor wireless, designed floor by floor.",
      text: "From the RF plan to the last cable run.",
    },
    facts: [
      {
        value: "3",
        label: "Venue types",
      },
      {
        value: "RF, antennas, cabling",
        label: "Scope",
      },
    ],
    parts: [
      {
        title: "Distributed Antenna Systems",
        line: "Indoor coverage, engineered.",
        groups: [
          {
            name: "Venues",
            items: ["Stadiums", "Airports", "Commercial buildings"],
          },
          {
            name: "Design",
            items: [
              "RF coverage planning",
              "Antenna placement",
              "Cable routing",
            ],
          },
          {
            name: "Drawings",
            items: ["DAS site drawings", "As-built drawings"],
          },
        ],
      },
    ],
    tools: ["AutoCAD", "MicroStation", "Microsoft Visio"],
    listPhoto: {
      file: "telecom-2",
      shows: "DAS: inside a stadium, airport or large building",
    },
    workPhoto: {
      file: "telecom-das-work",
      shows: "DAS: a floor plan with the antenna positions",
    },
  },
  {
    key: "rf",
    number: "03",
    name: "RF & Design",
    group: "Wireless",
    short:
      "Coverage and frequency planning, line-of-sight checks and link budgets for every site.",
    heading: "Signal, planned *before it is built.*",
    lead: "RF planning and microwave engineering: coverage, capacity and frequency plans, line-of-sight checks and link budgets.",
    intro: {
      heading: "Two sides of RF engineering.",
      text: "Planning the coverage, and engineering the links that carry it.",
    },
    facts: [
      {
        value: "2",
        label: "RF disciplines",
      },
      {
        value: "LOS, link budget",
        label: "Analysis",
      },
    ],
    parts: [
      {
        title: "RF Planning",
        line: "Meeting target network KPIs.",
        groups: [
          {
            name: "Planning",
            items: [
              "Coverage planning",
              "Capacity planning",
              "Frequency planning",
            ],
          },
          {
            name: "Optimization",
            items: ["Coverage", "Capacity", "Performance"],
          },
        ],
      },
      {
        title: "Microwave Engineering",
        line: "Point-to-point transport.",
        groups: [
          {
            name: "Links",
            items: [
              "Point-to-point (P2P) links",
              "Line-of-Sight (LOS) analysis",
            ],
          },
          {
            name: "Engineering",
            items: [
              "Antenna alignment & placement",
              "Path profile",
              "Link budget calculations",
            ],
          },
        ],
      },
    ],
    tools: ["Google Earth Pro", "ArcGIS", "AutoCAD"],
    listPhoto: {
      file: "telecom-3",
      shows: "RF: a coverage map on screen",
    },
    workPhoto: {
      file: "telecom-rf-work",
      shows: "RF: a coverage map or a link path profile",
    },
  },
  {
    key: "ae",
    number: "04",
    name: "As-Builts",
    group: "Wireless",
    short:
      "Drawings that record exactly what was installed on site, ready for maintenance and upgrades.",
    heading: "Drawings that match *what was built.*",
    lead: "As-built drawings and site documentation for wireless sites, alongside the construction drawings and assessments they close out.",
    intro: {
      heading: "Everything a site needs on paper.",
      text: "From the first suitability check to the final as-built set.",
    },
    facts: [
      {
        value: "6",
        label: "Deliverable types",
      },
      {
        value: "3",
        label: "CAD & GIS platforms",
      },
    ],
    parts: [
      {
        title: "Site Deliverables",
        line: "One package per site.",
        groups: [
          {
            name: "Design",
            items: [
              "Construction Drawings (CDs) with PVA",
              "Structural assessments",
              "SAED",
            ],
          },
          {
            name: "Approvals",
            items: ["Site suitability", "Zoning"],
          },
          {
            name: "Close-out",
            items: ["As-built drawings"],
          },
        ],
      },
    ],
    tools: ["ArcGIS", "AutoCAD", "MicroStation"],
    listPhoto: {
      file: "telecom-4",
      shows: "As-builts: a finished site drawing",
    },
    workPhoto: {
      file: "telecom-ae-work",
      shows: "As-builts: a finished drawing set",
    },
  },
  {
    key: "isp",
    number: "01",
    name: "ISP",
    group: "Wireline",
    short:
      "Inside plant: equipment rooms, racks, frames, cabling and power, laid out inside the building.",
    heading: "Every rack, frame and cable, *in its place.*",
    lead: "Inside-plant design in three layers: the room, the frames and cabling, and the connectivity and power that bring it to life.",
    intro: {
      heading: "Three layers, from layout to connection.",
      text: "We work from the facility down: where equipment sits, how it is cabled, and how it is patched and powered.",
    },
    facts: [
      {
        value: "3",
        label: "Design layers",
      },
      {
        value: "ODF, MDF, IDF",
        label: "Frames covered",
      },
    ],
    parts: [
      {
        title: "Facility & Room Layouts",
        line: "Where everything sits.",
        groups: [
          {
            name: "Room design",
            items: [
              "Equipment room layout design",
              "Rack and cabinet layouts",
              "Equipment placement documentation",
            ],
          },
        ],
      },
      {
        title: "Distribution Frames & Cabling",
        line: "How it is all connected.",
        groups: [
          {
            name: "Frames",
            items: [
              "Optical Distribution Frame (ODF) design",
              "MDF / IDF design",
            ],
          },
          {
            name: "Cabling",
            items: [
              "Structured cabling design",
              "Cable routing & tray layouts",
            ],
          },
        ],
      },
      {
        title: "Connectivity & Power",
        line: "What makes it run.",
        groups: [
          {
            name: "Connectivity",
            items: ["Fiber patching diagrams", "Connectivity diagrams"],
          },
          {
            name: "Power",
            items: ["Power layouts", "Grounding layouts"],
          },
        ],
      },
    ],
    tools: ["AutoCAD", "MicroStation", "Microsoft Visio"],
    listPhoto: {
      file: "telecom-5",
      shows: "ISP: an equipment room with racks and cable trays",
    },
    workPhoto: {
      file: "telecom-isp-work",
      shows: "ISP: a rack or equipment room layout drawing",
    },
  },
  {
    key: "fiber",
    number: "02",
    name: "OSP",
    group: "Wireline",
    short:
      "Outside plant: aerial and underground fiber routes, from the street to the doorstep.",
    heading: "Fiber design, from the street to the *doorstep.*",
    lead: "Route planning, pole loading, underground design and permit drawings in one module, built for aerial and underground rollouts.",
    intro: {
      heading: "Two parts. One fiber network, fully designed.",
      text: "Everything outside the building: the route, the poles, the trenches, and the last stretch to each home and office.",
    },
    facts: [
      {
        value: "20M+ ft",
        label: "Fiber designed",
      },
      {
        value: "150+",
        label: "Municipalities",
      },
      {
        value: "20+",
        label: "US states",
      },
    ],
    parts: [
      {
        title: "OSP Network Design & Field Engineering",
        line: "The main route and everything it sits on.",
        groups: [
          {
            name: "Route & Deployment Design",
            items: [
              "Fiber cable route planning",
              "Aerial fiber design",
              "Underground fiber design",
            ],
          },
          {
            name: "Structural & Civil",
            items: [
              "Pole surveys",
              "Pole Loading Analysis (PLA)",
              "Duct, conduit & trench design",
              "Manhole / handhole placement",
            ],
          },
          {
            name: "Documentation & Permitting",
            items: [
              "Fiber splicing diagrams",
              "Bill of Quantities (BOQ)",
              "GIS mapping",
              "Municipal permit drawings",
            ],
          },
        ],
      },
      {
        title: "FTTx Access Networks",
        line: "The last mile, to every home and business.",
        groups: [
          {
            name: "Last-Mile Architecture",
            items: ["End-to-end FTTH / FTTP design", "Fiber route planning"],
          },
          {
            name: "Multi-Modal Rollout",
            items: [
              "Aerial distribution",
              "Underground distribution",
              "Residential & enterprise density",
            ],
          },
        ],
      },
    ],
    tools: [
      "ArcGIS",
      "QGIS",
      "AutoCAD",
      "O-Calc Pro",
      "Civil 3D",
      "Google Earth Pro",
      "Trimble DA2",
    ],
    listPhoto: {
      file: "telecom-6",
      shows: "OSP: a street with poles and fiber cable",
    },
    workPhoto: {
      file: "telecom-fiber-work",
      shows: "OSP: a fiber route map or a splice diagram",
    },
  },
  {
    key: "row",
    number: "03",
    name: "Permitting",
    group: "Wireline",
    short:
      "Right-of-way permit design and documentation across 150+ municipalities.",
    heading: "Permits approved, *jurisdiction by jurisdiction.*",
    lead: "Right-of-Way permit design for fiber builds: mapped, designed and documented to each municipality’s rules.",
    intro: {
      heading: "A repeatable path to approval.",
      text: "GIS, design and documentation move in one workflow, across eight permit types.",
    },
    facts: [
      {
        value: "20M+ ft",
        label: "Designed",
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
    ],
    parts: [
      {
        title: "Permit Workflow",
        line: "From base map to permit package.",
        groups: [
          {
            name: "GIS",
            items: ["Base mapping", "Route and right-of-way data"],
          },
          {
            name: "Design",
            items: [
              "Permit-ready route design",
              "Jurisdiction standards applied",
            ],
          },
          {
            name: "Documentation",
            items: ["Permit drawings", "Application packages"],
          },
          {
            name: "Submission",
            items: ["Municipal coordination", "Revisions to approval"],
          },
        ],
      },
    ],
    tools: ["ArcGIS", "QGIS", "AutoCAD", "Civil 3D"],
    listPhoto: {
      file: "telecom-7",
      shows: "Permitting: a permit drawing, or a road or rail crossing",
    },
    workPhoto: {
      file: "telecom-row-work",
      shows: "Permitting: a permit drawing sheet",
    },
  },
  {
    key: "pla",
    number: "04",
    name: "PLA",
    group: "Wireline",
    short:
      "Pole Loading Analysis that shows whether each pole can safely take a new attachment.",
    heading: "Every pole checked *before the cable goes up.*",
    lead: "Pole Loading Analysis and make-ready engineering: we survey the pole, model the load, and draw what has to change.",
    intro: {
      heading: "From pole survey to make-ready.",
      text: "Three steps for every pole on the route.",
    },
    facts: [
      {
        value: "O-Calc Pro",
        label: "Analysis platform",
      },
      {
        value: "3",
        label: "Steps per pole",
      },
    ],
    parts: [
      {
        title: "Pole Loading Analysis",
        line: "Can the pole take the new attachment?",
        groups: [
          {
            name: "Survey",
            items: ["Pole surveys"],
          },
          {
            name: "Analysis",
            items: ["Pole Loading Analysis (PLA)"],
          },
          {
            name: "Make-ready",
            items: [
              "Pole attachment & placement drawings",
              "Pole loading drawings",
              "Make-ready engineering drawings",
            ],
          },
        ],
      },
    ],
    tools: ["O-Calc Pro", "Trimble DA2", "AutoCAD"],
    listPhoto: {
      file: "telecom-8",
      shows: "PLA: one pole with many attachments",
    },
    workPhoto: {
      file: "telecom-pla-work",
      shows: "PLA: a pole loading result on screen",
    },
  },
  {
    key: "drafting",
    number: "04",
    name: "Drafting",
    group: null,
    short: "Ten CAD deliverable types, from fiber routes to as-builts.",
    heading: "Field markups in. *Permit-ready drawings* out.",
    lead: "Ten core CAD deliverables in three groups, so your crews and permit offices get exactly the sheet they need.",
    intro: {
      heading: "Three groups of deliverables.",
      text: "Organised so a client can scan the list and find their drawing in seconds.",
    },
    facts: [
      {
        value: "10",
        label: "Drawing types",
      },
      {
        value: "3",
        label: "Deliverable groups",
      },
    ],
    parts: [
      {
        title: "Outside Plant & Fiber Drafting",
        line: "Routes and splices.",
        groups: [
          {
            name: "Drawings",
            items: [
              "OSP fiber route drawings",
              "Aerial & underground fiber drawings",
              "Fiber splice diagrams",
              "FTTH network layout drawings",
            ],
          },
        ],
      },
      {
        title: "Pole & Make-Ready Drafting",
        line: "What must change on the pole.",
        groups: [
          {
            name: "Drawings",
            items: [
              "Pole attachment & placement drawings",
              "Pole loading drawings",
              "Make-ready engineering drawings",
            ],
          },
        ],
      },
      {
        title: "Wireless, ISP & Compliance Packages",
        line: "Sites, rooms and approvals.",
        groups: [
          {
            name: "Drawings",
            items: [
              "ISP equipment room layouts",
              "DAS & wireless site drawings",
              "Municipal permit / construction drawings",
              "Post-build as-built drawings",
            ],
          },
        ],
      },
    ],
    tools: ["AutoCAD", "MicroStation", "Civil 3D", "Microsoft Visio"],
    listPhoto: null,
    workPhoto: {
      file: "telecom-drafting-work",
      shows: "Drafting: a field markup beside the finished drawing",
    },
  },
];

export const menuServices = telecomServices.filter((s) => s.group);

// an unknown key stops the build
export function telecomService(key: string) {
  const service = telecomServices.find((s) => s.key === key);
  if (!service)
    throw new Error(
      `There is no telecom service "${key}" in content/telecom.ts`,
    );
  return service;
}

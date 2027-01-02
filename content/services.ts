import { telecom } from "./telecom";

export type ServiceKey = "telecom" | "gis" | "bim" | "ai";

// *words* in a page's heading start on a new line
export type Service = {
  name: string;
  heading: string;
  lead: string;
  button: string;
  topPhoto: string; // what images/<key>/top.webp shows, for screen readers and Google
  blocks: {
    menu?: string; // heading above the topics in the menu and the footer
    label: string;
    heading: string;
    text: string;
    // picture: images/<key>/<key of the topic>.webp
    topics: {
      key: string;
      name: string;
      heading: string;
      text: string;
      points: { name: string; detail: string }[];
      photo: string;
    }[];
  }[];
  receive: {
    heading: string;
    items: { name: string; detail: string }[];
  };
  projects?: string[]; // what the three photos images/<key>/project-1.webp to project-3.webp show
};

export const services: Record<ServiceKey, Service> = {
  telecom, // its own file: telecom.ts
  gis: {
    name: "GIS",
    heading: "Every asset, *in its real place.*",
    lead: "We turn old drawings, surveys and field data into one accurate map that your teams can search, study and build from.",
    button: "See the five services",
    topPhoto: "A city center with glass towers, seen from above",
    blocks: [
      {
        label: "Five GIS services",
        heading: "One accurate map, start to finish.",
        text: "Data creation, base maps, analysis, asset management and smart city work.",
        topics: [
          {
            key: "data",
            name: "Data Creation",
            heading: "From paper and CAD to clean map data.",
            text: "Old maps, PDFs and CAD drawings become smart map layers, all in one database.",
            points: [
              {
                name: "Digitizing",
                detail:
                  "Paper maps and as-built drawings are drawn again as clean GIS layers.",
              },
              {
                name: "Georeferencing",
                detail:
                  "Every drawing is placed at its true position on the ground.",
              },
              {
                name: "Quality checks",
                detail:
                  "Overlapping lines, gaps and missing details are found and fixed.",
              },
            ],
            photo:
              "A woman traces an old water pipeline map on a light table, with the digital version on a screen beside her",
          },
          {
            key: "mapping",
            name: "Remote Sensing and Base Maps",
            heading: "The real shape of the land, measured.",
            text: "Satellite images, drone photos, LiDAR and ground surveys come together in one base map.",
            points: [
              {
                name: "Topographic maps",
                detail:
                  "Height, slopes and contour lines for design and drainage.",
              },
              {
                name: "Land base maps",
                detail: "Roads, buildings, rivers and legal property lines.",
              },
              {
                name: "LiDAR and imagery",
                detail: "Laser and photo data, cleaned and classified.",
              },
            ],
            photo:
              "A survey receiver, a laser scanner and a drone above a river valley, with a 3D terrain map on a tablet",
          },
          {
            key: "analysis",
            name: "Spatial Analysis",
            heading: "See the pattern, not the spreadsheet.",
            text: "Thousands of rows are hard to read. On a map, busy areas and gaps show at once.",
            points: [
              {
                name: "Heat and density maps",
                detail: "Where demand, faults or customers come together.",
              },
              {
                name: "Location questions",
                detail: "What is near, what is inside, and what is missing.",
              },
              {
                name: "Dashboards",
                detail:
                  "Live maps that managers can read without GIS training.",
              },
            ],
            photo:
              "A woman points to a busy area on a wall-size city heat map while her team looks on",
          },
          {
            key: "utility",
            name: "Utility and Asset Management",
            heading: "Know every pipe, pole and cable.",
            text: "Networks above and below the ground are mapped with their condition and repair history.",
            points: [
              {
                name: "Network mapping",
                detail: "Water, power, gas, telecom and roads in one place.",
              },
              {
                name: "Route and outage analysis",
                detail:
                  "The best route for a new line, and who loses service if one breaks.",
              },
              {
                name: "Asset records",
                detail:
                  "Age, material, condition and last repair for each item.",
              },
            ],
            photo:
              "An open street cabinet and cable vault, with the underground network mapped on a tablet",
          },
          {
            key: "smart-city",
            name: "Smart City and BIM with GIS",
            heading: "See the new building in the real city.",
            text: "A detailed building model is placed in the city map before work begins.",
            points: [
              {
                name: "BIM in the map",
                detail:
                  "Check how a new building meets streets, pipes and neighbors.",
              },
              {
                name: "Planning studies",
                detail: "Zoning, traffic, shadows and emergency access.",
              },
              {
                name: "One shared view",
                detail:
                  "City teams, engineers and owners look at the same model.",
              },
            ],
            photo:
              "Three planners around a table that shows a 3D city model with a new station in it",
          },
        ],
      },
    ],
    receive: {
      heading: "Files your teams can use on day one.",
      items: [
        {
          name: "Map database",
          detail: "Clean layers with checked details for every item",
        },
        {
          name: "Base maps",
          detail: "Topographic and land base maps, ready for design",
        },
        {
          name: "Web map or dashboard",
          detail: "A live view for people without GIS software",
        },
        {
          name: "Quality report",
          detail: "What was checked, found and fixed",
        },
      ],
    },
    projects: [
      "A city center beside a bay, with a highway, seen from above",
      "A road bridge over a river and low buildings beside it, seen from above",
      "City streets around an open green plot, seen from above",
    ],
  },
  bim: {
    name: "BIM",
    heading: "Build it on screen first. *Then on site.*",
    lead: "We turn drawings and scans into one smart 3D model, so problems are found early, when they are still easy to fix.",
    button: "See the five services",
    topPhoto:
      "A large building under construction beside a red crane, seen from above",
    blocks: [
      {
        label: "Five BIM services",
        heading: "One smart model, start to finish.",
        text: "Modeling, coordination, clash detection, planning and handover.",
        topics: [
          {
            key: "modeling",
            name: "3D Modeling",
            heading: "From flat drawings to a smart model.",
            text: "A wall in a drawing is two lines. In BIM it is a real wall, with its size, material and fire rating.",
            points: [
              {
                name: "CAD to BIM",
                detail: "Old plans, PDFs and DWG files become a 3D model.",
              },
              {
                name: "Smart parts",
                detail: "Change a door once, and every plan and list updates.",
              },
              {
                name: "Plans from the model",
                detail: "Floor plans, sections and elevations always match.",
              },
              {
                name: "Revit workflows",
                detail:
                  "Templates, part libraries and detail from LOD 200 to LOD 400.",
              },
            ],
            photo:
              "A flat floor plan on a tablet lifts up and becomes a 3D model of the building",
          },
          {
            key: "disciplines",
            name: "Architecture, Structure and MEPF",
            heading: "Three models that fit together.",
            text: "Each team works on its own model. Together they make one complete building.",
            points: [
              {
                name: "Architecture",
                detail: "Walls, roofs, stairs, glass, room areas and exits.",
              },
              {
                name: "Structure",
                detail:
                  "Foundations, columns, beams, slabs and steel reinforcement.",
              },
              {
                name: "MEPF",
                detail: "Air, power, water and fire protection.",
              },
            ],
            photo:
              "A cutaway building model with rooms, a blue steel frame and colored air, water and fire pipes",
          },
          {
            key: "coordination",
            name: "Clash Detection",
            heading: "Find the clash before the crew does.",
            text: "All models are joined and checked by rules, then the teams solve each problem together.",
            points: [
              {
                name: "Hard clashes",
                detail:
                  "Two parts in the same space, such as a duct through a beam.",
              },
              {
                name: "Soft clashes",
                detail:
                  "Not enough free space to open a panel or repair a pipe.",
              },
              {
                name: "Schedule clashes",
                detail:
                  "Two crews planned for the same place at the same time.",
              },
            ],
            photo:
              "A team at a large screen where a duct and a steel beam clash, marked in red",
          },
          {
            key: "planning",
            name: "4D and 5D Planning",
            heading: "See every week, and what it costs.",
            text: "Time and cost are linked to the model, so you can watch the building go up before work starts.",
            points: [
              {
                name: "4D: schedule",
                detail: "Each part is linked to its date, week by week.",
              },
              {
                name: "5D: quantities and cost",
                detail: "Concrete, pipes and doors are counted from the model.",
              },
              {
                name: "Site planning",
                detail: "Cranes, storage and safe areas are planned early.",
              },
            ],
            photo:
              "The same building in four stages: foundation, steel frame, walls under a crane, and finished",
          },
          {
            key: "scan-to-bim",
            name: "Scan to BIM and Handover",
            heading: "The building as it really is.",
            text: "A laser scan becomes an exact model, and the owner keeps using it for years.",
            points: [
              {
                name: "As-built models",
                detail: "Existing buildings, with real sizes and hidden pipes.",
              },
              {
                name: "Controlled data",
                detail: "Shared files, names and checks that follow ISO 19650.",
              },
              {
                name: "For the owner",
                detail:
                  "Manuals, warranties and service dates, ready as COBie data.",
              },
            ],
            photo:
              "A laser scanner in an old brick building, with the far side turning into a 3D model",
          },
        ],
      },
    ],
    receive: {
      heading: "One model, and everything taken from it.",
      items: [
        {
          name: "The 3D model",
          detail: "All disciplines together, in the detail you ask for",
        },
        {
          name: "Drawings",
          detail: "Plans, sections and elevations taken from the model",
        },
        {
          name: "Clash report",
          detail: "Each problem, its place and how it was solved",
        },
        {
          name: "Quantities and handover data",
          detail: "Material lists for cost, and records for the owner",
        },
      ],
    },
    projects: [
      "A 3D model of an open office with desks and meeting rooms",
      "Glass office towers in a city center",
      "A meeting room with a 3D office model on the wall screen",
    ],
  },
  ai: {
    name: "AI Solutions",
    heading: "From the first idea *to live software.*",
    lead: "Tell us what your business needs. Our people and AI agents build it, from custom software to cloud and mobile apps.",
    button: "See the five services",
    topPhoto:
      "Two software engineers discussing a software plan on a large wall screen",
    blocks: [
      {
        label: "Five AI and software services",
        heading: "Software, built around your business.",
        text: "Custom software, AI, automation, cloud applications and mobile apps.",
        topics: [
          {
            key: "software",
            name: "Custom Software Development",
            heading: "Made for the way you work.",
            text: "Tailored applications designed to solve complex business challenges with clean, maintainable code.",
            points: [
              {
                name: "Business systems",
                detail:
                  "Jobs, orders, stock, approvals and reports in one place.",
              },
              {
                name: "Websites and portals",
                detail: "Public sites, customer accounts and online forms.",
              },
              {
                name: "Code review",
                detail: "Each change is read and approved by a person.",
              },
            ],
            photo:
              "Two engineers reviewing a business application on one screen",
          },
          {
            key: "machine-learning",
            name: "AI & Machine Learning Solutions",
            heading: "Intelligence inside your daily work.",
            text: "From predictive models to natural language processing, we embed intelligence into your workflows.",
            points: [
              {
                name: "Predictive models",
                detail: "Past data shows what is likely to come next.",
              },
              {
                name: "Language processing",
                detail: "Software that reads and understands text.",
              },
              {
                name: "AI assistants",
                detail: "Answer questions, read documents and fill in forms.",
              },
            ],
            photo:
              "An analyst pointing at a chart where past values continue as a forecast",
          },
          {
            key: "automation",
            name: "Automation & Intelligent Systems",
            heading: "Less repeated work, every day.",
            text: "End-to-end process automation that reduces costs, eliminates errors and accelerates operations.",
            points: [
              {
                name: "Daily work",
                detail: "Repeated tasks, done by agents and checked by people.",
              },
              {
                name: "Connections",
                detail: "Linked to the systems you already use.",
              },
              {
                name: "Monitoring",
                detail:
                  "Agents watch the live system and report problems early.",
              },
            ],
            photo:
              "A robotic arm placing parcels on a sorting line while a supervisor checks a tablet",
          },
          {
            key: "cloud",
            name: "Scalable Cloud Applications",
            heading: "Ready for more users and more data.",
            text: "Cloud-native architectures on AWS, Azure and GCP that grow seamlessly with your business.",
            points: [
              { name: "Cloud platforms", detail: "AWS, Azure and GCP." },
              { name: "Busy hours", detail: "Tested with many users at once." },
              {
                name: "Safe release",
                detail:
                  "If something is wrong, the last good version comes back.",
              },
            ],
            photo: "An engineer with a laptop in a long aisle of servers",
          },
          {
            key: "mobile",
            name: "Mobile Apps & Games",
            heading: "From your website to the app store.",
            // TODO: the client's text stopped at "native iOS": Android and the games line are to be confirmed
            text: "Turn any website into native iOS and Android apps.",
            points: [
              {
                name: "Mobile apps",
                detail: "For customers, field crews and office teams.",
              },
              {
                name: "Games",
                detail: "Native games for phone and tablet.",
              },
              { name: "App stores", detail: "We handle the publishing steps." },
            ],
            photo:
              "Two hands playing a puzzle game on a phone, with an app layout on a tablet behind",
          },
        ],
      },
    ],
    receive: {
      heading: "Live, and in your name.",
      items: [
        {
          name: "The live product",
          detail: "On the web and in the app stores",
        },
        {
          name: "Code and accounts",
          detail: "Handed over with guides, in your name",
        },
        {
          name: "Monitoring",
          detail: "Speed, errors and use, all on one screen",
        },
        {
          name: "Support",
          detail: "Common questions answered, hard ones passed to a person",
        },
      ],
    },
  },
};

// *words* in a heading show in yellow
export type Service = {
  key: "gis" | "bim" | "ai";
  name: string;
  heading: string;
  lead: string;
  topPhoto: string; // what images/<key>-top.jpg should show
  // count: how many topics the block takes, in order
  blocks: { label: string; heading: string; text: string; count: number }[];
  // picture: images/<key>-<row number>.jpg
  topics: {
    key: string;
    name: string;
    heading: string;
    text: string;
    points: { name: string; detail: string }[];
    photo: string;
  }[];
  compare: {
    heading: string;
    text: string;
    before: string;
    after: string;
  } | null;
  flow: { step: string; approve: string | null }[] | null; // AI Solutions only
  receive: {
    heading: string;
    text: string;
    items: { name: string; detail: string }[];
  };
  projects: string[] | null; // what the three project photos should show
};

export const services: Record<Service["key"], Service> = {
  gis: {
    key: "gis",
    name: "GIS",
    heading: "Every asset, *in its real place.*",
    lead: "We turn old drawings, surveys and field data into one accurate map that your teams can search, study and build from.",
    topPhoto: "Wide photo: survey work, city or land from above",
    blocks: [
      {
        label: "Five GIS services",
        heading: "One accurate map, start to finish.",
        text: "Data creation, base maps, analysis, asset management and smart city work.",
        count: 5,
      },
    ],
    topics: [
      {
        key: "data",
        name: "Data creation",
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
        photo: "Team member turning an old map into GIS data on screen",
      },
      {
        key: "mapping",
        name: "Remote sensing and base maps",
        heading: "The real shape of the land, measured.",
        text: "Satellite images, drone photos, LiDAR and ground surveys come together in one base map.",
        points: [
          {
            name: "Topographic maps",
            detail: "Height, slopes and contour lines for design and drainage.",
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
        photo: "Drone or survey team at work in the field",
      },
      {
        key: "analysis",
        name: "Spatial analysis",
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
            detail: "Live maps that managers can read without GIS training.",
          },
        ],
        photo: "Screen photo of a real GIS dashboard or heat map",
      },
      {
        key: "utility",
        name: "Utility and asset management",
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
            detail: "Age, material, condition and last repair for each item.",
          },
        ],
        photo: "Field crew at a manhole, pole or cabinet",
      },
      {
        key: "smart-city",
        name: "Smart city and BIM with GIS",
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
            detail: "City teams, engineers and owners look at the same model.",
          },
        ],
        photo: "City view or planning project, from above",
      },
    ],
    compare: {
      heading: "The old map, and what we make from it.",
      text: "Drag the line to compare. Both pictures show the same place.",
      before: "The old paper map or CAD drawing",
      after: "The finished GIS map of the same place",
    },
    flow: null,
    receive: {
      heading: "Files your teams can use on day one.",
      text: "What you receive at the end of a GIS project.",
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
      "Best finished GIS project",
      "Second GIS project",
      "The GIS team at work",
    ],
  },
  bim: {
    key: "bim",
    name: "BIM",
    heading: "Build it on screen first. *Then on site.*",
    lead: "We turn drawings and scans into one smart 3D model, so problems are found early, when they are still easy to fix.",
    topPhoto: "Wide photo: a finished building or a large construction site",
    blocks: [
      {
        label: "Five BIM services",
        heading: "One smart model, start to finish.",
        text: "Modeling, coordination, clash detection, planning and handover.",
        count: 5,
      },
    ],
    topics: [
      {
        key: "modeling",
        name: "3D modeling",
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
        photo: "Team member working on a building model on screen",
      },
      {
        key: "disciplines",
        name: "Architecture, structure and MEPF",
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
        photo: "MEP systems in a ceiling, model or real photo",
      },
      {
        key: "coordination",
        name: "Clash detection",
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
            detail: "Not enough free space to open a panel or repair a pipe.",
          },
          {
            name: "Schedule clashes",
            detail: "Two crews planned for the same place at the same time.",
          },
        ],
        photo: "Coordination meeting with the model on a big screen",
      },
      {
        key: "planning",
        name: "4D and 5D planning",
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
        photo: "Construction site with crane",
      },
      {
        key: "scan-to-bim",
        name: "Scan to BIM and handover",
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
        photo: "Laser scanner inside or in front of a building",
      },
    ],
    compare: {
      heading: "The drawing, and what we make from it.",
      text: "Drag the line to compare. Both pictures show the same floor.",
      before: "The 2D plan or the laser scan",
      after: "The finished BIM model, same view",
    },
    flow: null,
    receive: {
      heading: "One model, and everything taken from it.",
      text: "What you receive at the end of a BIM project.",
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
      "Best finished BIM project",
      "Second BIM project",
      "The BIM team at work",
    ],
  },
  ai: {
    key: "ai",
    name: "AI Solutions",
    heading: "From the first idea *to live software.*",
    lead: "Tell us what your business needs. AI agents and our people plan it, build it, test it and keep it running.",
    topPhoto: "Wide photo: the team at work, screens visible",
    blocks: [
      {
        label: "Steps 1 to 3: before the build",
        heading: "First, agree what to build.",
        text: "Understand the business, set the cost, and try the design before any code is written.",
        count: 3,
      },
      {
        label: "Steps 4 to 7: build and run",
        heading: "Then build it, and keep it running.",
        text: "Agents write and test the code. People review it and approve each release.",
        count: 4,
      },
    ],
    topics: [
      {
        key: "discover",
        name: "Discover",
        heading: "First, understand the business.",
        text: "We start with your problem, not with the software. Agents collect what your teams say and find what is really slowing them down.",
        points: [
          {
            name: "Interviews and notes",
            detail: "What people need, sorted into clear topics.",
          },
          {
            name: "Current systems",
            detail: "What you already have, and what is worth keeping.",
          },
          {
            name: "One clear goal",
            detail: "A short brief that everyone agrees on.",
          },
        ],
        photo: "Interviews or notes on screen",
      },
      {
        key: "plan",
        name: "Plan",
        heading: "Know the cost before the first line of code.",
        text: "The brief becomes a list of features, a schedule and a price. Work starts only when you approve it.",
        points: [
          {
            name: "Features in order",
            detail: "What comes first, what comes next, what can wait.",
          },
          {
            name: "Schedule and cost",
            detail: "Every part has a date and a budget.",
          },
          {
            name: "Technical plan",
            detail: "How the parts connect, and where your data is kept.",
          },
        ],
        photo: "Project plan or schedule on screen",
      },
      {
        key: "design",
        name: "Design",
        heading: "Try it before it is built.",
        text: "You see every screen on phone and computer, and change it while changes are still quick.",
        points: [
          {
            name: "Clickable screens",
            detail: "Walk through the product as a real user would.",
          },
          {
            name: "Phone and computer",
            detail: "One design that works on both.",
          },
          {
            name: "Your brand",
            detail: "Your colors, your words, your way of working.",
          },
        ],
        photo: "App and website design on screen",
      },
      {
        key: "build",
        name: "Build",
        heading: "Agents write it. Engineers review it.",
        text: "AI agents write the code in small steps, so you see progress early. Our engineers check each change before it goes in.",
        points: [
          {
            name: "Apps and websites",
            detail: "For phone, tablet and browser.",
          },
          {
            name: "Data and connections",
            detail: "Linked to the systems you already use.",
          },
          {
            name: "Code review",
            detail: "Each change is read and approved by a person.",
          },
        ],
        photo: "Code on screen",
      },
      {
        key: "test",
        name: "Test",
        heading: "Find the problems before your users do.",
        text: "Every feature is tested again after every change, on real phones and with many users at once.",
        points: [
          {
            name: "Automatic checks",
            detail: "The full list runs again after each change.",
          },
          {
            name: "Security",
            detail: "Logins, permissions and private data are checked.",
          },
          {
            name: "Real conditions",
            detail: "Weak signal, old phones and busy hours.",
          },
        ],
        photo: "Test results or phone testing",
      },
      {
        key: "ship",
        name: "Ship",
        heading: "Live when you say so.",
        text: "The release is prepared, checked and ready. It goes live only after a person approves it.",
        points: [
          {
            name: "Safe release",
            detail: "If something is wrong, the last good version comes back.",
          },
          {
            name: "App stores and web",
            detail: "We handle the publishing steps.",
          },
          {
            name: "Handover",
            detail: "Code, accounts and guides, in your name.",
          },
        ],
        photo: "Release screen or launch day",
      },
      {
        key: "run",
        name: "Run",
        heading: "It keeps working after launch.",
        text: "Agents watch the live system day and night, answer common questions and report problems early.",
        points: [
          {
            name: "Monitoring",
            detail: "Speed, errors and use, all on one screen.",
          },
          {
            name: "Support",
            detail: "Common questions answered, hard ones passed to a person.",
          },
          {
            name: "Next version",
            detail: "What users ask for goes back into the plan.",
          },
        ],
        photo: "Live dashboard or support desk",
      },
    ],
    compare: null,
    flow: [
      {
        step: "Discover",
        approve: null,
      },
      {
        step: "Plan",
        approve: "The scope, the cost and the dates",
      },
      {
        step: "Design",
        approve: "How every screen looks and works",
      },
      {
        step: "Build",
        approve: null,
      },
      {
        step: "Test",
        approve: null,
      },
      {
        step: "Ship",
        approve: "The moment it goes live",
      },
      {
        step: "Run",
        approve: "What is sent to your customers",
      },
    ],
    receive: {
      heading: "What we build.",
      text: "If your team needs it and it runs on a screen, we can build it.",
      items: [
        {
          name: "Mobile apps",
          detail: "For customers, field crews and office teams",
        },
        {
          name: "Websites and portals",
          detail: "Public sites, customer accounts and online forms",
        },
        {
          name: "Business systems",
          detail: "Jobs, orders, stock, approvals and reports in one place",
        },
        {
          name: "AI assistants",
          detail: "Answer questions, read documents and fill in forms",
        },
        {
          name: "Automation",
          detail: "Repeated daily work, done by agents and checked by people",
        },
      ],
    },
    projects: null,
  },
};

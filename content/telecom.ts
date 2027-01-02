import type { Service } from "./services";

// the /telecom page. The menu and the footer show the same two blocks.
export const telecom: Service = {
  name: "Telecom",
  heading: "Wireless and wireline, *engineered end to end.*",
  lead: "Eight services in two divisions: wireless networks from RF plan to as-built, and wireline networks from the equipment room to the pole.",
  button: "See the eight services",
  topPhoto:
    "A technician in a safety harness connects a cable to an antenna on a cell tower above a bay",
  blocks: [
    {
      menu: "Wireless",
      label: "Four wireless services",
      heading: "Designing the radio network.",
      text: "4G and 5G, indoor systems, RF, and the drawings that close a site out.",
      topics: [
        {
          key: "wireless",
          name: "4G / 5G Network Design",
          heading: "Coverage, engineered site by site.",
          text: "Coverage, capacity and site planning for LTE and 5G NR networks, from macro towers to small cells.",
          points: [
            {
              name: "Macro sites",
              detail:
                "Tower design and structural assessments, antenna mounting, site layouts and elevations.",
            },
            {
              name: "Small cells",
              detail:
                "Site planning, pole and rooftop installations, compact layouts for targeted coverage.",
            },
            {
              name: "4G / 5G network",
              detail:
                "LTE and 5G NR planning, antenna configuration, RRU / RRH placement, optimization.",
            },
          ],
          photo:
            "A 5G antenna array and radio units on a tower, against a blue sky",
        },
        {
          key: "das",
          name: "DAS",
          heading: "Coverage that follows people indoors.",
          text: "Distributed antenna systems that bring reliable coverage into any large building or venue.",
          points: [
            {
              name: "Venues",
              detail:
                "Stadiums and arenas, airports and stations, offices, hotels and malls, hospitals and campuses, and any other large building.",
            },
            {
              name: "Design",
              detail:
                "RF coverage planning, antenna placement and cable routing.",
            },
            {
              name: "Drawings",
              detail: "DAS site drawings and as-built drawings.",
            },
          ],
          photo:
            "A cutaway office building: a donor antenna on the roof and indoor antennas on every floor, joined by a feeder cable",
        },
        {
          key: "rf",
          name: "RF & Design",
          heading: "Signal, planned before it is built.",
          text: "Coverage, capacity and frequency planning for every site.",
          points: [
            {
              name: "Planning",
              detail: "Coverage, capacity and frequency plans for each site.",
            },
            {
              name: "Optimization",
              detail:
                "Coverage, capacity and performance, tuned until the network meets its targets.",
            },
          ],
          photo:
            "An engineer points at a signal strength map of four named antenna sites, with a color scale from red (strong) to blue (weak)",
        },
        {
          key: "ae",
          name: "SAED & As-Builts",
          heading: "Drawings that match what was built.",
          text: "Drawings that record exactly what was installed on site, ready for maintenance and upgrades.",
          points: [
            { name: "SAED", detail: "Site suitability and zoning." },
            {
              name: "As-builts",
              detail: "As-built drawings and site documentation.",
            },
          ],
          photo:
            "Two engineers with a tablet beside a rooftop antenna tower, above a city",
        },
      ],
    },
    {
      menu: "Wireline",
      label: "Four wireline services",
      heading: "Designing the wired network.",
      text: "Inside plant, outside plant, permits and pole loading.",
      topics: [
        {
          key: "isp",
          name: "ISP",
          heading: "Every rack, frame and cable, in its place.",
          text: "Inside plant: equipment rooms, racks, frames, cabling and power, laid out inside the building.",
          points: [
            {
              name: "Room layouts",
              detail:
                "Equipment room layout design, rack and cabinet layouts, and equipment placement documentation.",
            },
            {
              name: "Frames and cabling",
              detail:
                "Optical Distribution Frame (ODF) and MDF / IDF design, structured cabling, cable routing and tray layouts.",
            },
            {
              name: "Connectivity and power",
              detail:
                "Fiber patching and connectivity diagrams, power layouts and grounding layouts.",
            },
          ],
          photo:
            "A technician checking a patch panel in an equipment room, with yellow fiber in trays above the racks",
        },
        {
          key: "fiber",
          name: "OSP",
          heading: "One fiber network, fully designed.",
          text: "Outside plant: aerial and underground fiber routes, from the street to the doorstep.",
          points: [
            {
              name: "Routes",
              detail: "Fiber route planning, aerial and underground.",
            },
            {
              name: "Civil works",
              detail: "Ducts, conduits, trenches, manholes and handholes.",
            },
            {
              name: "Documentation",
              detail:
                "Splicing diagrams, Bill of Quantities (BOQ), GIS mapping and permit drawings.",
            },
            {
              name: "Last mile (FTTx)",
              detail: "End-to-end FTTH / FTTP design for homes and businesses.",
            },
          ],
          photo:
            "A street with fiber on the poles, and below the ground a vault with a splice case and ducts to a street cabinet",
        },
        {
          key: "row",
          name: "Permitting",
          heading: "Permits approved, city by city.",
          text: "Right-of-way permit design and documentation for each municipality.",
          points: [
            {
              name: "GIS",
              detail: "Base mapping, route and right-of-way data.",
            },
            {
              name: "Design",
              detail:
                "Permit-ready route design, with jurisdiction standards applied.",
            },
            {
              name: "Documentation",
              detail: "Permit drawings and application packages.",
            },
            {
              name: "Submission",
              detail: "Municipal coordination, and revisions to approval.",
            },
          ],
          photo:
            "Two people review a fiber route on a plan, beside a permit review checklist",
        },
        {
          key: "pla",
          name: "PLA",
          heading: "Every pole checked before the cable goes up.",
          text: "Pole Loading Analysis that shows whether each pole can safely take a new attachment.",
          points: [
            {
              name: "Survey",
              detail: "Pole surveys along the whole route.",
            },
            {
              name: "Analysis",
              detail:
                "Pole Loading Analysis (PLA): can the pole take the new attachment?",
            },
            {
              name: "Make-ready",
              detail:
                "Pole attachment and placement, pole loading and make-ready engineering drawings.",
            },
          ],
          photo:
            "A pole load analysis report: a pole with its crossarm, wind load, fiber attachment, attachment height and span, and a utilization chart",
        },
      ],
    },
  ],
  receive: {
    heading: "Every drawing you need.",
    items: [
      {
        name: "Fiber drawings",
        detail:
          "Aerial and underground routes, splice diagrams and FTTH network layouts",
      },
      {
        name: "Pole drawings",
        detail: "Attachment and placement, pole loading and make-ready",
      },
      {
        name: "Site and room drawings",
        detail: "DAS and wireless sites, and ISP equipment rooms",
      },
      {
        name: "Permit and as-built sets",
        detail:
          "Municipal permit and construction drawings, and post-build as-builts",
      },
    ],
  },
};

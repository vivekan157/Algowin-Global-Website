// example: true marks a made-up role. Leave it out on real ones.
export type Job = {
  title: string;
  team: string;
  place: string;
  type: string;
  about: string;
  does: string[];
  needs: string[];
  example?: boolean;
};

export const jobs: Job[] = [
  {
    title: "OSP Fiber Designer",
    team: "Telecom",
    place: "City, State",
    type: "Full time",
    about:
      "Design fiber routes from the central office to the home, on poles and underground.",
    does: [
      "Draw fiber routes and splice plans",
      "Prepare permit drawings",
      "Check designs against field survey data",
    ],
    needs: [
      "Experience with outside plant design",
      "AutoCAD and a GIS tool",
      "Clear written English",
    ],
    example: true,
  },
  {
    title: "GIS Analyst",
    team: "GIS",
    place: "Remote, United States",
    type: "Full time",
    about:
      "Turn drawings, surveys and field data into clean maps that clients can trust.",
    does: [
      "Build and check map layers",
      "Find and fix gaps in the data",
      "Make web maps and dashboards",
    ],
    needs: [
      "ArcGIS or QGIS",
      "Experience with map databases",
      "An eye for detail",
    ],
    example: true,
  },
  {
    title: "BIM Modeler",
    team: "BIM",
    place: "City, State",
    type: "Contract",
    about:
      "Build 3D models from drawings and laser scans, and keep them right as the project changes.",
    does: [
      "Model architecture, structure or MEPF",
      "Join models and check for clashes",
      "Take drawings and quantities from the model",
    ],
    needs: [
      "Revit",
      "Able to read construction drawings",
      "Experience on building projects",
    ],
    example: true,
  },
  {
    title: "AI Engineer",
    team: "AI Solutions",
    place: "Remote, United States",
    type: "Full time",
    about:
      "Build software with AI agents, from the first idea to a system that people use every day.",
    does: [
      "Set up agents and the tools they use",
      "Review the code that agents write",
      "Watch live systems and improve them",
    ],
    needs: [
      "Strong Python or TypeScript",
      "Experience running software in production",
      "Clear thinking about safety and privacy",
    ],
    example: true,
  },
];

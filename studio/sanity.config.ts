import { DocumentTextIcon, EarthGlobeIcon } from "@sanity/icons";
import { visionTool } from "@sanity/vision";
import { buildLegacyTheme, defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { deskStructure } from "./deskStructure";
import { schemaTypes } from "./schemas";

const teal = "#0FB7A4";

export default defineConfig({
  name:     "default",
  title:    "CixFactor",
  subtitle: "CMS do blog",
  icon:     DocumentTextIcon,

  theme: buildLegacyTheme({
    "--brand-primary": teal,
    "--focus-color":   teal,
  }),

  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset:   process.env.SANITY_STUDIO_DATASET || "production",

  plugins: [
    structureTool({ structure: deskStructure }),
    visionTool({
      name:              "vision",
      title:             "Consulta GROQ",
      icon:              EarthGlobeIcon,
      defaultApiVersion: "2024-01-01",
    }),
  ],

  schema: { types: schemaTypes },
});

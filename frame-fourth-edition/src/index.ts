import { Frame, TemplateSettingsConfig } from "@cardanvil/frame-kit";

import preview from "./regular/w.png";
import { regularLayoutConfig } from "./regular/config";

const fourthEditionSettings = {
  dividerBarStyle: {
    type: "select",
    label: "Flavor Divider Bar",
    helperText:
      "Style of the divider bar between rules and flavor text, or none to leave a plain gap.",
    defaultValue: "none",
    options: ["none", "modern", "portal"],
  },
} as const satisfies TemplateSettingsConfig;

export const fourthEditionFrame = {
  name: "4th Edition",
  description: "4th Edition frame",
  tags: ["4th Edition"],
  previewImage: preview,
  config: {
    layouts: {
      normal: regularLayoutConfig,
    },
  },
  templateSettings: fourthEditionSettings,
} as const satisfies Frame;

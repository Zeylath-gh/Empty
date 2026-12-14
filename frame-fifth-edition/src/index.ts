import {
  CollectorInfoBox,
  Frame,
  retroCollectorInfoLines as fifthEditionCollectorInfoLines,
  TemplateSettingsConfig,
  withCollectorInfoDefaults,
} from "@cardanvil/frame-kit";

import preview from "./preview.png";
import { regularLayoutConfig } from "./regular/config";

// Matches M15's collector info bounds and shares its canvas size.
export const defaultCollectorInfoBounds = {
  x: 460,
  y: 3880,
  width: 2330,
  height: 200,
  fontSize: 58,
  color: "white",
  shadow: true,
  shadowOffsetX: 4,
  shadowOffsetY: 6,
  // Printed on the frame body under the text box, not on the border ring, so
  // neither a border color nor "No Border" ever reaches it.
  overrides: [],
  // Artist and creator name, each centered on its own line.
  lines: fifthEditionCollectorInfoLines,
} as const satisfies CollectorInfoBox;

export const fifthEditionSettings = {
  useNoBorder: {
    type: "boolean",
    label: "No Border",
    defaultValue: false,
  },
  dividerBarStyle: {
    type: "select",
    label: "Flavor Divider Bar",
    helperText:
      "Style of the divider bar between rules and flavor text, or none to leave a plain gap.",
    defaultValue: "none",
    options: ["none", "modern", "portal"],
  },
} as const satisfies TemplateSettingsConfig;

export const fifthEditionFrame = {
  name: "5th Edition",
  description: "5th Edition frame",
  previewImage: preview,
  tags: ["5th Edition"],
  config: {
    layouts: {
      normal: withCollectorInfoDefaults(
        regularLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
  },
  templateSettings: {
    ...fifthEditionSettings,
  },
} as const satisfies Frame;

import { Frame } from "@cardanvil/frame-kit";

import preview from "./regular/w.png";
import { regularLayoutConfig } from "./regular/config";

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
} as const satisfies Frame;

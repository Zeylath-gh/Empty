import { Frame } from "@cardanvil/frame-kit";

import { regularLayoutConfig } from "./regular/config";

export const fourthEditionFrame = {
  name: "4th Edition",
  description: "4th Edition frame scaffold without image assets.",
  tags: ["4th Edition"],
  config: {
    layouts: {
      normal: regularLayoutConfig,
    },
  },
} as const satisfies Frame;

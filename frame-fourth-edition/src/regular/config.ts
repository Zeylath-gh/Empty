import { CardBoxes, LayoutConfig } from "@cardanvil/frame-kit";

import * as base from "./base";
import * as land from "./land";
import * as masks from "./masks";

const boxes: CardBoxes = {};

export const regularLayoutConfig: LayoutConfig = {
  boxes,
  frameAssets: {
    base,
    land,
  },
  masks,
};

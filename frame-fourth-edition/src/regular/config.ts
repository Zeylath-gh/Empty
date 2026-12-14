import {
  CardBoxes,
  CollectorInfoBox,
  LayoutConfig,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import * as land from "./land";
import * as masks from "./masks";

// Bounds are scaled from the reference card's frame outline to the Anvil sheet.
const boxes: CardBoxes = {
  art: {
    x: 452,
    y: 506,
    width: 2363,
    height: 1893,
  },
  mana: {
    x: 462,
    y: 288,
    width: 2433,
    height: 143,
    fontSize: 183,
    shadow: false,
    textAlign: "right",
    verticalAlign: "center",
  },
  title: {
    x: 390,
    y: 266,
    width: 2484,
    height: 171,
    fontFamily: "Goudy Medieval",
    color: "white",
    fontSize: 137,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
  },
  type: {
    x: 390,
    y: 2422,
    width: 2484,
    height: 226,
    fontFamily: "MPlantin",
    color: "white",
    fontSize: 108,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
  },
  setSymbol: {
    x: 2822,
    y: 2536,
    width: 357,
    height: 151,
  },
  rules: {
    x: 525,
    y: 2665,
    width: 2214,
    height: 1135,
    fontSize: 132,
  },
  pt: {
    x: 2584,
    y: 3911,
    width: 407,
    height: 179,
    color: "white",
    fontSize: 145,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
    textAlign: "center",
  },
  ptImage: {
    x: 2584,
    y: 3911,
  },
  collectorInfo: {
    x: 442,
    y: 3896,
    width: 2381,
    height: 111,
    fontFamily: "MPlantin",
    fontSize: 111,
    color: "white",
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
    overrides: [],
    lines: [
      {
        align: "left",
        elements: [{ type: "artist", prefix: "Illus. " }],
      },
    ],
  } satisfies CollectorInfoBox,
};

export const regularLayoutConfig: LayoutConfig = {
  boxes,
  frameAssets: {
    base,
    land,
  },
  masks,
};

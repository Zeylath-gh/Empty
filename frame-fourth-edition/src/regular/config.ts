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
    y: 272,
    width: 2481,
    height: 185,
    fontSize: 183,
    shadow: false,
    textAlign: "right",
    verticalAlign: "center",
  },
  title: {
    x: 446,
    y: 293,
    width: 2484,
    height: 171,
    fontFamily: "Goudy Medieval",
    color: "white",
    fontSize: 124,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
  },
  type: {
    x: 417,
    y: 2431,
    width: 2484,
    height: 226,
    fontFamily: "MPlantin",
    color: "white",
    fontSize: 87,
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
    x: 540,
    y: 2701,
    width: 2182,
    height: 1063,
    fontFamily: "MPlantin",
    flavorFontFamily: "MPlantin",
    fontSize: 153,
  },
  pt: {
    x: 2572,
    y: 3935,
    width: 407,
    height: 179,
    color: "white",
    fontSize: 118,
    shadow: true,
    shadowColor: "#000000",
    shadowOffsetX: 10,
    shadowOffsetY: 10,
    textAlign: "center",
    verticalAlign: "center",
  },
  ptImage: {
    x: 2572,
    y: 3935,
  },
  collectorInfo: {
    x: 442,
    y: 3896,
    width: 2381,
    height: 111,
    fontFamily: "MPlantin",
    fontSize: 88,
    color: "white",
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
    verticalAlign: "center",
    overrides: [],
    lines: [
      {
        align: "left",
        fontFamily: "MPlantin",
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

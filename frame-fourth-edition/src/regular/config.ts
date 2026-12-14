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
    x: 485,
    y: 554,
    width: 2296,
    height: 1840,
  },
  mana: {
    x: 495,
    y: 327,
    width: 2411,
    height: 180,
    fontSize: 178,
    shadow: false,
    textAlign: "right",
    verticalAlign: "center",
  },
  title: {
    x: 479,
    y: 347,
    width: 2414,
    height: 166,
    fontFamily: "Goudy Medieval",
    color: "white",
    fontSize: 121,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
  },
  type: {
    x: 451,
    y: 2425,
    width: 2414,
    height: 220,
    fontFamily: "MPlantin",
    color: "white",
    fontSize: 85,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
  },
  setSymbol: {
    x: 2788,
    y: 2527,
    width: 347,
    height: 147,
  },
  rules: {
    x: 571,
    y: 2687,
    width: 2120,
    height: 1033,
    fontFamily: "MPlantin",
    flavorFontFamily: "MPlantin",
    fontSize: 149,
  },
  pt: {
    x: 2545,
    y: 3887,
    width: 396,
    height: 174,
    color: "white",
    fontSize: 115,
    shadow: true,
    shadowColor: "#000000",
    shadowOffsetX: 10,
    shadowOffsetY: 10,
    textAlign: "center",
    verticalAlign: "center",
  },
  ptImage: {
    x: 2545,
    y: 3887,
  },
  collectorInfo: {
    x: 476,
    y: 3849,
    width: 2314,
    height: 108,
    fontFamily: "MPlantin",
    fontSize: 86,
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

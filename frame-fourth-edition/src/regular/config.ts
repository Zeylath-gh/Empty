import { CardBoxes, LayoutConfig } from "@cardanvil/frame-kit";

import * as base from "./base";
import * as land from "./land";
import * as masks from "./masks";

// Card Conjurer's 1500x2100 bounds mapped through the centered face crop to
// the Anvil 3264x4440 sheet, including its 144x141px bleed.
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
  },
  title: {
    x: 390,
    y: 266,
    width: 2484,
    height: 171,
    fontFamily: "Goudy Medieval",
    color: "white",
    fontSize: 171,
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
    fontSize: 133,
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
    fontSize: 149,
    textAlign: "center",
  },
  pt: {
    x: 2584,
    y: 3911,
    width: 407,
    height: 179,
    color: "white",
    fontSize: 179,
    shadow: true,
    shadowOffsetX: 6,
    shadowOffsetY: 6,
    textAlign: "center",
  },
  ptImage: {
    x: 2584,
    y: 3911,
  },
};

export const regularLayoutConfig: LayoutConfig = {
  boxes,
  frameAssets: {
    base,
    land,
  },
  masks,
};

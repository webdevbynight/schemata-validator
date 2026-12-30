import type { ParseArgsOptionsConfig } from "node:util";

export const mockedParseArgsOptionsConfig: ParseArgsOptionsConfig = {
  files: {
    type: "string",
    multiple: true,
    short: "f"
  },
  paths: {
    type: "string",
    multiple: true,
    short: "p"
  },
  exclude: {
    type: "string",
    multiple: true,
    short: "e"
  },
  "dry-run": {
    type: "boolean",
    short: "d"
  },
  version: {
    type: "boolean",
    short: "v"
  },
  help: {
    type: "boolean",
    short: "h"
  }
};

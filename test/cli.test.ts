import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { cli, SchemataValidator } from "../src/index.js";
import { parseCliArgs } from "../src/utils/parse-cli-args.js";
import { showHelp } from "../src/utils/show-help.js";
import { showVersion } from "../src/utils/show-version.js";
import { mockedValidCliOptions } from "./utils/fixtures/mocked-valid-cli-options.js";

let originalArgv: string[];

vi.mock("../src/utils/show-help.js", () => ({ showHelp: vi.fn() }));
vi.mock("../src/utils/show-version.js", () => ({ showVersion: vi.fn() }));
vi.mock("../src/utils/parse-cli-args.js", () => ({ parseCliArgs: vi.fn() }));
vi.mock("../src/schemata-validator.js", () => {
  const MockClass = vi.fn();
  MockClass.prototype.validate = vi.fn().mockResolvedValue([]);
  MockClass.prototype.log = vi.fn();
  return { SchemataValidator: MockClass };
});

beforeEach(() => {
  originalArgv = process.argv;
});
afterEach(() => {
  process.argv = originalArgv;
  vi.restoreAllMocks();
});

it.each(["--help", "-h"])("should display help content when %s is passed", async flag => {
  process.argv = ["node", "cli.js", flag];
  await cli();
  expect(showHelp).toHaveBeenCalled();
  expect(SchemataValidator).not.toHaveBeenCalled();
});
it.each(["--version", "-v"])("should show version when %s is passed", async flag => {
  process.argv = ["node", "cli.js", flag];
  await cli();
  expect(showVersion).toHaveBeenCalled();
  expect(SchemataValidator).not.toHaveBeenCalled();
});
it("should exit with code 1 when the CLI args are invalid", async () => {
  const exitSpy = vi.spyOn(process, "exit").mockImplementation(() => undefined as never);
  const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  process.argv = ["node", "cli.js", "unexpected"];
  vi.mocked(parseCliArgs).mockImplementationOnce(() => {
    throw new Error("Unexpected argument unexpected.");
  });
  await cli();
  expect(errorSpy).toHaveBeenCalledWith("Unexpected argument unexpected.");
  expect(exitSpy).toHaveBeenCalledWith(1);
  expect(SchemataValidator).not.toHaveBeenCalled();
});
it.each(mockedValidCliOptions)(
  "should validate files when $args is passed",
  async ({ args, expected }) => {
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(() => undefined as never);
    vi.mocked(parseCliArgs).mockReturnValueOnce(expected);
    process.argv = ["node", "cli.js", ...args];
    await cli();
    expect(parseCliArgs).toHaveBeenCalledWith(args, expect.any(Object));
    expect(SchemataValidator).toHaveBeenCalledWith(expected);
    expect(exitSpy).not.toHaveBeenCalled();
  }
);

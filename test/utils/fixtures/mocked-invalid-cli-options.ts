export const mockedInvalidCliOptions = [
  {
    args: ["--files", "docs/index.html", "--an-option-that-does-not-exist"],
    expectedErrorMessage: "Unknown option '--an-option-that-does-not-exist'"
  },
  {
    args: ["--dry-run=yes"],
    expectedErrorMessage: "Option '-d, --dry-run' does not take an argument"
  },
  {
    args: ["positional"],
    expectedErrorMessage: "Unexpected argument positional"
  },
  {
    args: ["--", "foo"],
    expectedErrorMessage: "Unexpected argument foo"
  },
  {
    args: ["--files", "docs/index.html", ""],
    expectedErrorMessage: "The option --files cannot have an empty value"
  },
  {
    args: ["--files", "docs/index.html", " "],
    expectedErrorMessage: "The option --files cannot have an empty value"
  }
];

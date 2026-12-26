#!/usr/bin/env node
import { run } from "./cli.js";

// Executable entry point installed by the `bin` field of package.json.
process.exitCode = await run(process.argv.slice(2), {
  stdout: (text) => {
    process.stdout.write(text);
  },
  stderr: (text) => {
    process.stderr.write(text);
  },
});

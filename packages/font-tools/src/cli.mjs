import { buildFont } from "./build.mjs";
import { checkFont } from "./check.mjs";
import { findFontDirs, findWorkspaceRoot } from "./config.mjs";
import { publishFont } from "./publish.mjs";

const usage = `Usage:
  fonts build <dir|--all>
  fonts check <dir|--all>
  fonts publish <name> [pnpm publish flags]`;

async function dirsFor(target) {
  if (target === "--all") {
    const root = await findWorkspaceRoot(process.cwd());
    return findFontDirs(root);
  }
  return [target ?? "."];
}

export async function run(argv) {
  const [command, ...args] = argv;

  if (command === "build") {
    for (const dir of await dirsFor(args[0])) await buildFont(dir);
    return;
  }

  if (command === "check") {
    for (const dir of await dirsFor(args[0])) await checkFont(dir);
    return;
  }

  if (command === "version") {
    throw new Error("Set the version directly in package.json");
  }

  if (command === "publish") {
    await publishFont(args[0], args.slice(1));
    return;
  }

  console.log(usage);
  if (command) process.exitCode = 1;
}

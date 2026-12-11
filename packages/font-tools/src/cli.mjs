import { resolve } from "node:path";
import { buildFont } from "./build.mjs";
import { checkFont } from "./check.mjs";
import {
  findFontDirs,
  findWorkspaceRoot,
  isFontDir,
  resolveFontDir
} from "./config.mjs";
import { publishFont } from "./publish.mjs";

const USAGE = `Usage:
  pnpm fonts -h | --help
  pnpm fonts build <name>
  pnpm fonts build --all
  pnpm fonts check <name>
  pnpm fonts check --all
  pnpm fonts publish <name> [--dry-run] [--no-git-checks] [--tag <tag>]
`;

async function dirsFor(target) {
  if (target === "--all") {
    const root = await findWorkspaceRoot(process.cwd());
    return findFontDirs(root);
  }

  const path = resolve(process.cwd(), target ?? ".");
  if (await isFontDir(path)) return [path];

  const root = await findWorkspaceRoot(process.cwd());
  const { dir } = await resolveFontDir(root, target);
  return [dir];
}

export async function run(argv) {
  const [command, ...args] = argv;

  if (command === "-h" || command === "--help" || command === "help") {
    console.log(USAGE);
    return;
  }

  if (command === "build") {
    for (const dir of await dirsFor(args[0])) await buildFont(dir);
    return;
  }

  if (command === "check") {
    for (const dir of await dirsFor(args[0])) await checkFont(dir);
    return;
  }

  if (command === "publish") {
    await publishFont(args[0], args.slice(1));
    return;
  }

  console.log(USAGE);
  if (command) process.exitCode = 1;
}

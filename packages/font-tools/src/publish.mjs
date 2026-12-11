import { spawn } from "node:child_process";
import { findWorkspaceRoot, resolveFontDir } from "./config.mjs";

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else
        reject(new Error(`${command} ${args.join(" ")} exited with ${code}`));
    });
  });
}

export async function publishFont(target, flags) {
  const root = await findWorkspaceRoot(process.cwd());
  const { manifest } = await resolveFontDir(root, target);
  console.log(`publishing ${manifest.name}@${manifest.version}`);
  await run("pnpm", ["--filter", manifest.name, "publish", ...flags], root);
}

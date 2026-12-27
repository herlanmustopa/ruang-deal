// Workaround for a Windows-only bug in Next.js 16.5 static export.
//
// The client router prefetches segment data from flat files such as
// `investor/__next.investor.__PAGE__.txt`. On Windows, `next build` joins the
// segment path with backslashes before replacing "/" with ".", so the files land
// in nested folders (`investor/__next.investor/__PAGE__.txt`) and every
// prefetch returns 404. This flattens those folders back to the names the
// client requests. On Linux and macOS (CI) there is nothing to fix.
import { readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.argv[2] ?? "out";
let moved = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.") || name === "__next") {
      for (const file of filesUnder(p)) {
        // __next.investor/__PAGE__.txt -> __next.investor.__PAGE__.txt
        const flat = `${name}.${relative(p, file).split(sep).join(".")}`;
        renameSync(file, join(dir, flat));
        moved++;
      }
      rmSync(p, { recursive: true });
    } else {
      walk(p);
    }
  }
}

walk(root);
if (moved) console.log(`fix-segment-files: flattened ${moved} segment prefetch file(s) in ${root}`);

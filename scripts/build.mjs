import esbuild from "esbuild";
import { statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outFile = path.join(rootDir, "passable-media-player-card.js");

await esbuild.build({
  entryPoints: [path.join(rootDir, "src", "index.ts")],
  outfile: outFile,
  bundle: true,
  format: "iife",
  target: "es2022",
  minify: true,
  legalComments: "none",
  banner: {
    js: "/** Passable Media Player Card v2.0.0 | Material 3 Expressive Lit Custom Card */",
  },
});

const sizeBytes = statSync(outFile).size;
console.log(
  `Built passable-media-player-card.js (${(sizeBytes / 1024).toFixed(1)} KB / ${sizeBytes.toLocaleString()} bytes)`
);

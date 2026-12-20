import {build} from "esbuild";
import {copyFile} from "node:fs/promises";

await build({
  entryPoints: ["src/catalogue/main.tsx"],
  bundle: true,
  outdir: "preview-assets",
  entryNames: "catalogue",
  assetNames: "[name]-[hash]",
  loader: {".woff2": "file"},
  minify: true,
  define: {"process.env.NODE_ENV": '"production"'}
});
await copyFile("node_modules/material-symbols/LICENSE", "preview-assets/material-symbols-LICENSE.txt");

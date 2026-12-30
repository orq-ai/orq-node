// The same application-owned .mts sources supply both sides of the
// @orq-ai/node/langchain export. TypeScript always emits .mjs for .mts.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const temp = mkdtempSync(".langchain-build-");
try {
  for (const file of readdirSync("src/langchain").filter((f) => f.endsWith(".mts"))) {
    const source = readFileSync(join("src/langchain", file), "utf8");
    const common = source.replace(/(from\s+["']\.\.?\/[^"']+)\.mjs(["'])/g, "$1.js$2");
    writeFileSync(join(temp, file.replace(/\.mts$/, ".ts")), common);
  }
  writeFileSync(join(temp, "tsconfig.json"), JSON.stringify({
    extends: "../tsconfig.json",
    compilerOptions: {
      rootDir: ".",
      outDir: "../langchain",
      sourceMap: false,
      declarationMap: false,
      noEmitOnError: true
    },
    include: ["*.ts"]
  }));
  execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "-p", temp], { stdio: "inherit" });
} finally {
  rmSync(temp, { recursive: true });
}

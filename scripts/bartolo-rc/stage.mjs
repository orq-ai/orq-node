// Only the new package in the scratch directory is modified. Preserve the
// RC's npm layout, dependency lock, hooks and LangChain sources.
import { cpSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

const rc = process.argv[2];
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const write = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
const generated = read("package.json");
const manifest = read(join(rc, "package.json"));
assert.equal(generated.name, manifest.name);
assert.deepEqual(generated.dependencies, manifest.dependencies);
assert.deepEqual(generated.peerDependencies, manifest.peerDependencies);
manifest.version = generated.version;
const lock = read(join(rc, "package-lock.json"));
lock.version = lock.packages[""].version = generated.version;
write("package-lock.json", lock);
const jsr = read(join(rc, "jsr.json"));
write("jsr.json", { ...jsr, version: generated.version });

// Supply the documented extensionless entry points and both module formats
// from the original .mts sources. No compiled JS is copied from Speakeasy.
for (const [path, file] of Object.entries(jsr.exports)) {
  if (path === ".") continue;
  manifest.exports[path] = file.replace(/^\.\/src\//, "./").replace(/\.ts$/, ".js");
}
manifest.exports["./core"] = "./core.js";
manifest.exports["./lib/files"] = "./lib/files.js";
manifest.exports["./langchain"] = {
  import: { types: "./langchain/index.d.mts", default: "./langchain/index.mjs" },
  require: { types: "./langchain/index.d.ts", default: "./langchain/index.js" },
};
write("package.json", manifest);
for (const file of [
  "tsconfig.json", ".npmignore", "eslint.config.mjs", "README.md", "RUNTIMES.md", "FUNCTIONS.md",
  "src/hooks/global.ts", "src/hooks/registration.ts", "src/langchain",
]) {
  cpSync(join(rc, file), file, { recursive: true });
}
appendFileSync(".npmignore", "\n!/**/*.mts\n");

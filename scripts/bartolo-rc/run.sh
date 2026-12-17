#!/usr/bin/env bash
# Run either side of the RC comparison in a fresh directory, outside the SDK.
set -euo pipefail
umask 022
scripts=$(cd "$(dirname "$0")" && pwd -P)
repo=$(cd "$scripts/../.." && pwd -P)
rc="$repo/packages/orq-rc"
phase=${1:?expected generate or compare}
bartolo=$(cd "${2:?expected Bartolo checkout}" && pwd -P)
tests="$bartolo/sdk-tests"
mkdir -p "${3:?expected artifact directory}"
artifacts=$(cd "$3" && pwd -P)
if [[ "$phase" == generate ]]; then
  baseline=$(cd "${4:?expected pinned baseline checkout}" && pwd -P)
elif [[ "$phase" != compare ]]; then
  echo "Expected generate or compare" >&2
  exit 2
fi
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
unset ORQ_API_KEY ORQ_MANAGEMENT_KEY OPENAI_API_KEY ANTHROPIC_API_KEY LANGCHAIN_API_KEY LANGSMITH_API_KEY
unset NODE_PATH PYTHONPATH PYTHONOPTIMIZE
export LANGCHAIN_TRACING_V2=false LANGSMITH_TRACING=false PYTHONDONTWRITEBYTECODE=1 PIP_DISABLE_PIP_VERSION_CHECK=1
go build -C "$bartolo" -o "$work/bartolo" .

npm_args=(--ignore-scripts --no-audit --no-fund --no-save --no-package-lock --silent)
npm install --prefix compiler "${npm_args[@]}" typescript@5.9.3
if [[ "$phase" == generate ]]; then
  # The root npm package includes .ts and .mjs files recursively.
  (cd "$repo" && npm pack --ignore-scripts --dry-run --json) > stable.json
  node <<'JS'
const [stable] = require("./stable.json");
const leaked = stable.files.filter(file => file.path.startsWith("scripts/bartolo-rc/"));
require("node:assert/strict").deepEqual(leaked, [], "RC tooling leaked into the stable package");
JS
  NODE_PATH="$work/compiler/node_modules" python3 "$tests/rc.py" generate typescript "$repo" "$artifacts" --baseline "$baseline"
  cd sdk
  node "$scripts/stage.mjs" "$rc"
  npm ci --ignore-scripts --no-audit --no-fund
  npm run build -- --noEmitOnError
  node "$scripts/build-langchain.mjs"
  npm run lint
  npm pack --ignore-scripts --silent --pack-destination "$artifacts"
  exit
fi

NODE_PATH="$work/compiler/node_modules" python3 "$tests/rc.py" reference typescript "$repo" "$artifacts"
export BARTOLO_COMPAT_RELEASE="$work/release.json"
BARTOLO_COMPAT_NODE_VERSION=$(node -p 'require("./release.json").node')
export BARTOLO_COMPAT_NODE_VERSION
tarball="orq-ai-node-$BARTOLO_COMPAT_NODE_VERSION.tgz"
for side in published candidate; do
  mkdir "$side"
  (
    cd "$side"
    source="$work"
    if [[ "$side" == candidate ]]; then source="$artifacts"; fi
    npm install "${npm_args[@]}" "$source/$tarball" typescript@5.9.3 @types/node@22.20.8 \
      @langchain/core@1.1.39 zod@3.25.76 dotenv@16.6.1
    cp "$tests"/{consumer.ts,node_helpers.ts,loopback.py} "$scripts/integrations.mjs" .
    node_modules/.bin/tsc --strict --target ES2022 --module Node16 --noEmitOnError consumer.ts node_helpers.ts
    node node_helpers.js
    python3 loopback.py --language typescript
    if [[ "$side" == published ]]; then
      node integrations.mjs --reference
    else
      for kind in cts mts; do cp "$scripts/package-consumer.ts" "consumer.$kind"; done
      cp "$rc/examples/deploymentsInvoke.example.ts" .
      node_modules/.bin/tsc --strict --noEmit --module NodeNext --target ES2022 \
        consumer.mts consumer.cts deploymentsInvoke.example.ts
      node integrations.mjs
    fi
  )
done

cd candidate
cp "$tests"/{typescript.cjs,node_requests.cjs} .
original="$work/published/node_modules/@orq-ai/node"
target="$work/candidate/node_modules/@orq-ai/node"
node - "$original/package.json" "$target/package.json" <<'JS'
const assert = require("node:assert/strict");
const [before, after] = process.argv.slice(2).map(file => require(file));
for (const key of ["name", "version", "type", "main", "types", "engines", "sideEffects", "dependencies",
  "peerDependencies", "peerDependenciesMeta", "optionalDependencies", "typesVersions"]) {
  assert.deepEqual(after[key], before[key], "package.json: " + key);
}
for (const [path, entry] of Object.entries(before.exports)) {
  // LangChain has separate types for ESM and CommonJS, exercised above.
  if (path !== "./langchain") assert.deepEqual(after.exports[path], entry, "exports: " + path);
}
console.log("Node · package requirements and existing entry points matched");
JS
# Without separate declarations TypeScript can collapse both identical package IDs.
mkdir reference
(cd "$original" && find . -name '*.d.ts' ! -path './packages/*' -print0 | tar --null -cf - -T -) | tar -xf - -C reference
node typescript.cjs "$PWD/reference" "$target"
node_modules/.bin/tsc --strict --target ES2022 --module Node16 --noEmit contract.ts
node node_requests.cjs "$work/reference-lock/contract.json" "$original" "$target"

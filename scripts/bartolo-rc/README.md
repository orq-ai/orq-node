# Compare the Node RC with Bartolo

Speakeasy still publishes to npm. On a prerelease run, the
[parity workflow](../../.github/workflows/bartolo-rc.yml) starts a separate
read-only job on the same commit. Bartolo reads `openapi-prerelease.yaml`
and the version in `packages/orq-rc/.speakeasy/gen.yaml`. It updates a
temporary naming profile from an older SDK and generates fresh sources.
Only the RC packaging files and hand-written extensions come from this checkout.

After publication, a second job downloads the candidate from this run
and the exact npm tarball for the requested RC. It installs each in a
separate directory and fails on a missing release, a mismatched input
or incompatible behavior. The result does not roll back publication.
Stable releases are unaffected.

The checks cover strict TypeScript compilation, eager and lazy clients,
standalone functions, public declarations, Zod, JSON helpers and HTTP
requests. The candidate builds both ESM and CommonJS from the existing
LangChain sources and restores extensionless imports. Tests exercise
deployment hooks, streaming, callbacks and OTLP on loopback.

## Replay without publishing

Run **Bartolo RC parity** manually or open a PR changing these scripts.
Both run generation and comparison against the already published RC.
The two artifacts are `bartolo-node-rc` (candidate, version, OpenAPI
digest and schema diff) and `bartolo-node-parity` (test log).

For a local replay of RC 68 from this checkout, use Go, Node 24, npm,
Python 3.12 with pip. Use a fresh artifact directory.

```bash
work=$(mktemp -d)
git clone -q https://github.com/orq-ai/bartolo.git "$work/bartolo"
git -C "$work/bartolo" checkout -q e2171b91979524ab2e1799f5fcceea4434917666
git clone -q . "$work/baseline"
git -C "$work/baseline" checkout -q d8606c964a9d88ef16d02d697bf3b5e9f5ab39de
bash scripts/bartolo-rc/run.sh generate "$work/bartolo" "$work/candidate" "$work/baseline"
bash scripts/bartolo-rc/run.sh compare "$work/bartolo" "$work/candidate"
```

RC 68 replays from RC 67. The next RC starts from RC 68. Update the pinned
commits in the workflow only after reviewing the comparison and `schema.diff`.
The disposable profile permits breaking changes to be measured. A green run
does not approve a breaking schema change or switch publishers.

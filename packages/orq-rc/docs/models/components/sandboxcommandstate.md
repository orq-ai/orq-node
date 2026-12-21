# SandboxCommandState

Check exit_code when completed. An interrupted outcome is uncertain. Inspect the workspace before starting another command.

## Example Usage

```typescript
import { SandboxCommandState } from "@orq-ai/node/models/components";

let value: SandboxCommandState = "failed";
```

## Values

```typescript
"running" | "completed" | "timed_out" | "canceled" | "failed" | "interrupted"
```
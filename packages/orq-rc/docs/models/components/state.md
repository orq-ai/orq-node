# State

A failed sandbox cannot resume. You can read its command history and usage until deletion or expiry.

## Example Usage

```typescript
import { State } from "@orq-ai/node/models/components";

let value: State = "created";
```

## Values

```typescript
"created" | "starting" | "running" | "stopping" | "suspended" | "failed" | "deleting"
```
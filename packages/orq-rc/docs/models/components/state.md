# State

After worker loss, resume can recover a failed sandbox with a verified durable workspace. Other failed sandboxes retain history and usage until deletion or expiry.

## Example Usage

```typescript
import { State } from "@orq-ai/node/models/components";

let value: State = "created";
```

## Values

```typescript
"created" | "starting" | "running" | "stopping" | "suspended" | "failed" | "deleting"
```
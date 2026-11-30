# CreateRouterResponseServiceTier

Processing mode for the request. Ultrafast is available for GPT-6 Astra on US/global processing. Fast uses premium low-latency processing; priority remains a backward-compatible alias.

## Example Usage

```typescript
import { CreateRouterResponseServiceTier } from "@orq-ai/node/models/operations";

let value: CreateRouterResponseServiceTier = "auto";
```

## Values

```typescript
"auto" | "default" | "flex" | "fast" | "ultrafast" | "scale" | "priority"
```
# Window

Look-back window aggregated on each evaluation tick. `billing_period` aggregates from the start of the workspace's current billing period and is only supported for the `genai.ingestion.bytes` metric.

## Example Usage

```typescript
import { Window } from "@orq-ai/node/models/components";

let value: Window = "7d";
```

## Values

```typescript
"5m" | "15m" | "30m" | "1h" | "4h" | "1d" | "7d" | "billing_period"
```
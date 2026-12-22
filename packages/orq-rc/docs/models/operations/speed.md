# Speed

Inference speed for supported Claude models on Anthropic and Vertex AI. Fast mode costs more and cannot be combined with batch or priority processing.

## Example Usage

```typescript
import { Speed } from "@orq-ai/node/models/operations";

let value: Speed = "fast";
```

## Values

```typescript
"standard" | "fast"
```
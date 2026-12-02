# TraceContext

Trace and root span identifiers carried by the trace summary.

## Example Usage

```typescript
import { TraceContext } from "@orq-ai/node/models/components";

let value: TraceContext = {};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `traceId`          | *string*           | :heavy_minus_sign: | N/A                |
| `spanId`           | *string*           | :heavy_minus_sign: | N/A                |
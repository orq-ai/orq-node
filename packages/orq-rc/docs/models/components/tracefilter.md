# TraceFilter

## Example Usage

```typescript
import { TraceFilter } from "@orq-ai/node/models/components";

let value: TraceFilter = {};
```

## Fields

| Field                                                                       | Type                                                                        | Required                                                                    | Description                                                                 |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `field`                                                                     | *string*                                                                    | :heavy_minus_sign:                                                          | Field name, up to 128 characters of letters, digits, and _ . : - .          |
| `op`                                                                        | *string*                                                                    | :heavy_minus_sign:                                                          | N/A                                                                         |
| `values`                                                                    | *string*[]                                                                  | :heavy_minus_sign:                                                          | Values to compare against. Up to 100 entries of up to 4096 characters each. |
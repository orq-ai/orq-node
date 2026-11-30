# ListAnthropicModelsRequest

## Example Usage

```typescript
import { ListAnthropicModelsRequest } from "@orq-ai/node/models/operations";

let value: ListAnthropicModelsRequest = {};
```

## Fields

| Field                                                               | Type                                                                | Required                                                            | Description                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `limit`                                                             | *number*                                                            | :heavy_minus_sign:                                                  | Number of models to return.                                         |
| `afterId`                                                           | *string*                                                            | :heavy_minus_sign:                                                  | Return models after this ID.                                        |
| `beforeId`                                                          | *string*                                                            | :heavy_minus_sign:                                                  | Return models before this ID. Send after_id or before_id, not both. |
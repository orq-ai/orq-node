# RetrieveModelResponseBody

Model retrieved.

## Example Usage

```typescript
import { RetrieveModelResponseBody } from "@orq-ai/node/models/operations";

let value: RetrieveModelResponseBody = {
  created: 214857,
  id: "<id>",
  object: "model",
  ownedBy: "<value>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `created`                                                                        | *number*                                                                         | :heavy_check_mark:                                                               | Unix timestamp (seconds) when the model was added.                               |
| `id`                                                                             | *string*                                                                         | :heavy_check_mark:                                                               | Model identifier in provider/model format (e.g. openai/gpt-4o).                  |
| `object`                                                                         | [operations.RetrieveModelObject](../../models/operations/retrievemodelobject.md) | :heavy_check_mark:                                                               | Always "model".                                                                  |
| `ownedBy`                                                                        | *string*                                                                         | :heavy_check_mark:                                                               | The provider that owns the model (e.g. openai, anthropic).                       |
# RetrieveModelRequest

## Example Usage

```typescript
import { RetrieveModelRequest } from "@orq-ai/node/models/operations";

let value: RetrieveModelRequest = {
  modelId: "<id>",
};
```

## Fields

| Field                                                               | Type                                                                | Required                                                            | Description                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `modelId`                                                           | *string*                                                            | :heavy_check_mark:                                                  | The model identifier in provider/model format (e.g. openai/gpt-4o). |
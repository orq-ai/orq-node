# RetrieveAnthropicModelRequest

## Example Usage

```typescript
import { RetrieveAnthropicModelRequest } from "@orq-ai/node/models/operations";

let value: RetrieveAnthropicModelRequest = {
  modelId: "<id>",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `modelId`                                                    | *string*                                                     | :heavy_check_mark:                                           | Model ID in Anthropic format, for example claude-sonnet-4-5. |
# CountAnthropicMessageTokensResponseBody

Token count for the request.

## Example Usage

```typescript
import { CountAnthropicMessageTokensResponseBody } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokensResponseBody = {
  inputTokens: 698646,
};
```

## Fields

| Field                                             | Type                                              | Required                                          | Description                                       |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| `inputTokens`                                     | *number*                                          | :heavy_check_mark:                                | Number of input tokens the request would consume. |
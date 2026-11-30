# CountAnthropicMessageTokens2Image

An image, supplied as base64 data or a URL.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2Image } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokens2Image = {
  source: {
    type: "base64",
  },
  type: "image",
};
```

## Fields

| Field                                                                                                                                                                            | Type                                                                                                                                                                             | Required                                                                                                                                                                         | Description                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cacheControl`                                                                                                                                                                   | [operations.CountAnthropicMessageTokens2AnthropicCacheControl](../../models/operations/countanthropicmessagetokens2anthropiccachecontrol.md)                                     | :heavy_minus_sign:                                                                                                                                                               | Prompt-cache marker. Placed on the last block whose prefix should be cached.                                                                                                     |
| `source`                                                                                                                                                                         | [operations.CountAnthropicMessageTokens2Source](../../models/operations/countanthropicmessagetokens2source.md)                                                                   | :heavy_check_mark:                                                                                                                                                               | N/A                                                                                                                                                                              |
| `type`                                                                                                                                                                           | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesType](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagestype.md) | :heavy_check_mark:                                                                                                                                                               | Block type.                                                                                                                                                                      |
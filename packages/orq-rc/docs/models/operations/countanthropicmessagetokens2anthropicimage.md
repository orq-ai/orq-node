# CountAnthropicMessageTokens2AnthropicImage

An image, supplied as base64 data or a URL.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2AnthropicImage } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokens2AnthropicImage = {
  source: {
    type: "url",
  },
  type: "image",
};
```

## Fields

| Field                                                                                                                                                                                                          | Type                                                                                                                                                                                                           | Required                                                                                                                                                                                                       | Description                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cacheControl`                                                                                                                                                                                                 | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContentCacheControl](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontentcachecontrol.md) | :heavy_minus_sign:                                                                                                                                                                                             | Prompt-cache marker. Placed on the last block whose prefix should be cached.                                                                                                                                   |
| `source`                                                                                                                                                                                                       | [operations.CountAnthropicMessageTokens2AnthropicRequestSource](../../models/operations/countanthropicmessagetokens2anthropicrequestsource.md)                                                                 | :heavy_check_mark:                                                                                                                                                                                             | N/A                                                                                                                                                                                                            |
| `type`                                                                                                                                                                                                         | *"image"*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                             | Block type.                                                                                                                                                                                                    |
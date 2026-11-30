# CreateAnthropicMessage2AnthropicImage

An image, supplied as base64 data or a URL.

## Example Usage

```typescript
import { CreateAnthropicMessage2AnthropicImage } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2AnthropicImage = {
  source: {
    type: "base64",
  },
  type: "image",
};
```

## Fields

| Field                                                                                                                                                                                                | Type                                                                                                                                                                                                 | Required                                                                                                                                                                                             | Description                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cacheControl`                                                                                                                                                                                       | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContentCacheControl](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontentcachecontrol.md) | :heavy_minus_sign:                                                                                                                                                                                   | Prompt-cache marker. Placed on the last block whose prefix should be cached.                                                                                                                         |
| `source`                                                                                                                                                                                             | [operations.CreateAnthropicMessage2AnthropicSource](../../models/operations/createanthropicmessage2anthropicsource.md)                                                                               | :heavy_check_mark:                                                                                                                                                                                   | N/A                                                                                                                                                                                                  |
| `type`                                                                                                                                                                                               | *"image"*                                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                                   | Block type.                                                                                                                                                                                          |
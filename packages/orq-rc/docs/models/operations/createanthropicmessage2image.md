# CreateAnthropicMessage2Image

An image, supplied as base64 data or a URL.

## Example Usage

```typescript
import { CreateAnthropicMessage2Image } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2Image = {
  source: {
    type: "url",
  },
  type: "image",
};
```

## Fields

| Field                                                                                                                                                                  | Type                                                                                                                                                                   | Required                                                                                                                                                               | Description                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cacheControl`                                                                                                                                                         | [operations.CreateAnthropicMessage2AnthropicCacheControl](../../models/operations/createanthropicmessage2anthropiccachecontrol.md)                                     | :heavy_minus_sign:                                                                                                                                                     | Prompt-cache marker. Placed on the last block whose prefix should be cached.                                                                                           |
| `source`                                                                                                                                                               | [operations.TwoSource](../../models/operations/twosource.md)                                                                                                           | :heavy_check_mark:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `type`                                                                                                                                                                 | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesType](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagestype.md) | :heavy_check_mark:                                                                                                                                                     | Block type.                                                                                                                                                            |
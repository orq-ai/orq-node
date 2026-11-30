# CreateAnthropicMessage2Text

Text content.

## Example Usage

```typescript
import { CreateAnthropicMessage2Text } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2Text = {
  text: "<value>",
  type: "text",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `cacheControl`                                                                                                     | [operations.CreateAnthropicMessage2CacheControl](../../models/operations/createanthropicmessage2cachecontrol.md)   | :heavy_minus_sign:                                                                                                 | Prompt-cache marker. Placed on the last block whose prefix should be cached.                                       |
| `citations`                                                                                                        | Record<string, *any*>                                                                                              | :heavy_minus_sign:                                                                                                 | Source citations attached to the block.                                                                            |
| `text`                                                                                                             | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | Text to send.                                                                                                      |
| `type`                                                                                                             | [operations.CreateAnthropicMessage2AnthropicType](../../models/operations/createanthropicmessage2anthropictype.md) | :heavy_check_mark:                                                                                                 | Block type.                                                                                                        |
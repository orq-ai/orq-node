# System2

## Example Usage

```typescript
import { System2 } from "@orq-ai/node/models/operations";

let value: System2 = {
  text: "<value>",
  type: "text",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `cacheControl`                                                                                             | [operations.SystemCacheControl](../../models/operations/systemcachecontrol.md)                             | :heavy_minus_sign:                                                                                         | Prompt-cache marker. Placed on the last block whose prefix should be cached.                               |
| `text`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | System prompt text.                                                                                        |
| `type`                                                                                                     | [operations.CreateAnthropicMessageSystemType](../../models/operations/createanthropicmessagesystemtype.md) | :heavy_check_mark:                                                                                         | Block type.                                                                                                |
# CountAnthropicMessageTokensSystem2

## Example Usage

```typescript
import { CountAnthropicMessageTokensSystem2 } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokensSystem2 = {
  text: "<value>",
  type: "text",
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `cacheControl`                                                                                                                         | [operations.CountAnthropicMessageTokensSystemCacheControl](../../models/operations/countanthropicmessagetokenssystemcachecontrol.md)   | :heavy_minus_sign:                                                                                                                     | Prompt-cache marker. Placed on the last block whose prefix should be cached.                                                           |
| `text`                                                                                                                                 | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | System prompt text.                                                                                                                    |
| `type`                                                                                                                                 | [operations.CountAnthropicMessageTokensSystemAnthropicType](../../models/operations/countanthropicmessagetokenssystemanthropictype.md) | :heavy_check_mark:                                                                                                                     | Block type.                                                                                                                            |
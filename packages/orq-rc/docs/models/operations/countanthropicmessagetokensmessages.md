# CountAnthropicMessageTokensMessages

## Example Usage

```typescript
import { CountAnthropicMessageTokensMessages } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokensMessages = {
  content: "<value>",
  role: "assistant",
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `content`                                                                                                | *operations.CountAnthropicMessageTokensContent*                                                          | :heavy_check_mark:                                                                                       | Message content: a string, or an array of content blocks.                                                |
| `role`                                                                                                   | [operations.CountAnthropicMessageTokensRole](../../models/operations/countanthropicmessagetokensrole.md) | :heavy_check_mark:                                                                                       | Author of the message. Consecutive turns with the same role are combined.                                |
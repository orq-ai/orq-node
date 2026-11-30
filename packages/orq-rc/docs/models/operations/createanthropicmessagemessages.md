# CreateAnthropicMessageMessages

## Example Usage

```typescript
import { CreateAnthropicMessageMessages } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessageMessages = {
  content: "<value>",
  role: "user",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `content`                                                                                      | *operations.CreateAnthropicMessageContent*                                                     | :heavy_check_mark:                                                                             | Message content: a string, or an array of content blocks.                                      |
| `role`                                                                                         | [operations.CreateAnthropicMessageRole](../../models/operations/createanthropicmessagerole.md) | :heavy_check_mark:                                                                             | Author of the message. Consecutive turns with the same role are combined.                      |
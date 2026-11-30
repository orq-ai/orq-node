# ContentThinking

Reasoning the model produced before its answer.

## Example Usage

```typescript
import { ContentThinking } from "@orq-ai/node/models/operations";

let value: ContentThinking = {
  thinking: "<value>",
  type: "thinking",
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `signature`                                                                                                  | *string*                                                                                                     | :heavy_minus_sign:                                                                                           | Signature to send back when continuing the conversation.                                                     |
| `thinking`                                                                                                   | *string*                                                                                                     | :heavy_check_mark:                                                                                           | Reasoning text.                                                                                              |
| `type`                                                                                                       | [operations.CreateAnthropicMessageContentType](../../models/operations/createanthropicmessagecontenttype.md) | :heavy_check_mark:                                                                                           | Block type.                                                                                                  |
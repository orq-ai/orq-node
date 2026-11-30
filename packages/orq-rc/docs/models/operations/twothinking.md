# TwoThinking

Reasoning from an earlier assistant turn, with its signature.

## Example Usage

```typescript
import { TwoThinking } from "@orq-ai/node/models/operations";

let value: TwoThinking = {
  thinking: "<value>",
  type: "thinking",
};
```

## Fields

| Field                                                                                                                                                                                  | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `signature`                                                                                                                                                                            | *string*                                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                                     | Signature that lets the model verify the reasoning was its own.                                                                                                                        |
| `thinking`                                                                                                                                                                             | *string*                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                     | Reasoning text.                                                                                                                                                                        |
| `type`                                                                                                                                                                                 | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContent6Type](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontent6type.md) | :heavy_check_mark:                                                                                                                                                                     | Block type.                                                                                                                                                                            |
# RedactedThinking

Opaque reasoning the provider encrypted before returning it.

## Example Usage

```typescript
import { RedactedThinking } from "@orq-ai/node/models/operations";

let value: RedactedThinking = {
  data: "<value>",
  type: "redacted_thinking",
};
```

## Fields

| Field                                                                                                                                                                                  | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data`                                                                                                                                                                                 | *string*                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                     | Encrypted reasoning payload.                                                                                                                                                           |
| `type`                                                                                                                                                                                 | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContent7Type](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontent7type.md) | :heavy_check_mark:                                                                                                                                                                     | Block type.                                                                                                                                                                            |
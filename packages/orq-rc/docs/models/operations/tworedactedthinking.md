# TwoRedactedThinking

Opaque reasoning the provider encrypted before returning it.

## Example Usage

```typescript
import { TwoRedactedThinking } from "@orq-ai/node/models/operations";

let value: TwoRedactedThinking = {
  data: "<value>",
  type: "redacted_thinking",
};
```

## Fields

| Field                                                                                                                                                                                            | Type                                                                                                                                                                                             | Required                                                                                                                                                                                         | Description                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `data`                                                                                                                                                                                           | *string*                                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                               | Encrypted reasoning payload.                                                                                                                                                                     |
| `type`                                                                                                                                                                                           | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContent7Type](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontent7type.md) | :heavy_check_mark:                                                                                                                                                                               | Block type.                                                                                                                                                                                      |
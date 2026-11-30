# CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesCacheControl } from "@orq-ai/node/models/operations";

let value:
  CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesCacheControl = {
    type: "ephemeral",
  };
```

## Fields

| Field                                                                                                                                                                                  | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                                                                                                  | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesTtl](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagesttl.md)                   | :heavy_minus_sign:                                                                                                                                                                     | Cache lifetime. Defaults to 5m.                                                                                                                                                        |
| `type`                                                                                                                                                                                 | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContent2Type](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontent2type.md) | :heavy_check_mark:                                                                                                                                                                     | Cache control type.                                                                                                                                                                    |
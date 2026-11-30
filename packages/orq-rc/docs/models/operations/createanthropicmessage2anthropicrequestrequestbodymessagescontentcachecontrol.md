# CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContentCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContentCacheControl } from "@orq-ai/node/models/operations";

let value:
  CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContentCacheControl =
    {
      type: "ephemeral",
    };
```

## Fields

| Field                                                                                                                                                                                                  | Type                                                                                                                                                                                                   | Required                                                                                                                                                                                               | Description                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                                                                                                                                  | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContentTtl](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontentttl.md)                     | :heavy_minus_sign:                                                                                                                                                                                     | Cache lifetime. Defaults to 5m.                                                                                                                                                                        |
| `type`                                                                                                                                                                                                 | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContent25ContentType](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontent25contenttype.md) | :heavy_check_mark:                                                                                                                                                                                     | Cache control type.                                                                                                                                                                                    |
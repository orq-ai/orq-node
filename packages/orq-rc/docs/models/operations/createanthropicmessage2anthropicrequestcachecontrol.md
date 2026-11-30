# CreateAnthropicMessage2AnthropicRequestCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CreateAnthropicMessage2AnthropicRequestCacheControl } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2AnthropicRequestCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                                                                                                | Type                                                                                                                                                                                 | Required                                                                                                                                                                             | Description                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                                                                                                                | [operations.CreateAnthropicMessage2AnthropicRequestTtl](../../models/operations/createanthropicmessage2anthropicrequestttl.md)                                                       | :heavy_minus_sign:                                                                                                                                                                   | Cache lifetime. Defaults to 5m.                                                                                                                                                      |
| `type`                                                                                                                                                                               | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContentType](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontenttype.md) | :heavy_check_mark:                                                                                                                                                                   | Cache control type.                                                                                                                                                                  |
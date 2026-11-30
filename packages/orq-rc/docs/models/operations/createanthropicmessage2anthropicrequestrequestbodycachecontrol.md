# CreateAnthropicMessage2AnthropicRequestRequestBodyCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CreateAnthropicMessage2AnthropicRequestRequestBodyCacheControl } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2AnthropicRequestRequestBodyCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                                                                                                  | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                                                                                                  | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyTtl](../../models/operations/createanthropicmessage2anthropicrequestrequestbodyttl.md)                                   | :heavy_minus_sign:                                                                                                                                                                     | Cache lifetime. Defaults to 5m.                                                                                                                                                        |
| `type`                                                                                                                                                                                 | [operations.CreateAnthropicMessage2AnthropicRequestRequestBodyMessagesContent5Type](../../models/operations/createanthropicmessage2anthropicrequestrequestbodymessagescontent5type.md) | :heavy_check_mark:                                                                                                                                                                     | Cache control type.                                                                                                                                                                    |
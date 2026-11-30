# ContentRedactedThinking

Encrypted reasoning the provider returned.

## Example Usage

```typescript
import { ContentRedactedThinking } from "@orq-ai/node/models/operations";

let value: ContentRedactedThinking = {
  data: "<value>",
  type: "redacted_thinking",
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `data`                                                                                                                         | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | Encrypted reasoning payload.                                                                                                   |
| `type`                                                                                                                         | [operations.CreateAnthropicMessageContentAnthropicType](../../models/operations/createanthropicmessagecontentanthropictype.md) | :heavy_check_mark:                                                                                                             | Block type.                                                                                                                    |
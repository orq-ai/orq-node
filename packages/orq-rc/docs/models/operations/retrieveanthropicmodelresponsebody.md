# RetrieveAnthropicModelResponseBody

Model retrieved.

## Example Usage

```typescript
import { RetrieveAnthropicModelResponseBody } from "@orq-ai/node/models/operations";

let value: RetrieveAnthropicModelResponseBody = {
  capabilities: {
    batch: {
      supported: true,
    },
    citations: {
      supported: true,
    },
    codeExecution: {
      supported: false,
    },
    contextManagement: {
      clearThinking20251015: {
        supported: true,
      },
      clearToolUses20250919: {
        supported: false,
      },
      compact20260112: {
        supported: false,
      },
      supported: false,
    },
    effort: {
      high: {
        supported: true,
      },
      low: {
        supported: false,
      },
      max: {
        supported: true,
      },
      medium: {
        supported: true,
      },
      supported: false,
      xhigh: {
        supported: true,
      },
    },
    imageInput: {
      supported: false,
    },
    pdfInput: {
      supported: true,
    },
    structuredOutputs: {
      supported: false,
    },
    thinking: {
      supported: false,
      types: {
        adaptive: {
          supported: false,
        },
        enabled: {
          supported: false,
        },
      },
    },
  },
  createdAt: new Date("2026-01-05T05:27:09.243Z"),
  displayName: "Cordie_Harris61",
  id: "<id>",
  maxInputTokens: 862222,
  maxTokens: 566024,
  type: "model",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `capabilities`                                                                                             | [components.PublicAnthropicModelCapabilities](../../models/components/publicanthropicmodelcapabilities.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `createdAt`                                                                                                | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)              | :heavy_check_mark:                                                                                         | Creation time of the model.                                                                                |
| `displayName`                                                                                              | *string*                                                                                                   | :heavy_check_mark:                                                                                         | Human-readable model name.                                                                                 |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | Model ID in Anthropic format.                                                                              |
| `maxInputTokens`                                                                                           | *number*                                                                                                   | :heavy_check_mark:                                                                                         | Context window in tokens.                                                                                  |
| `maxTokens`                                                                                                | *number*                                                                                                   | :heavy_check_mark:                                                                                         | Maximum output tokens.                                                                                     |
| `type`                                                                                                     | [operations.RetrieveAnthropicModelType](../../models/operations/retrieveanthropicmodeltype.md)             | :heavy_check_mark:                                                                                         | Object type.                                                                                               |
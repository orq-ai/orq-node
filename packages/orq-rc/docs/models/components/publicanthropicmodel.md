# PublicAnthropicModel

## Example Usage

```typescript
import { PublicAnthropicModel } from "@orq-ai/node/models/components";

let value: PublicAnthropicModel = {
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
  createdAt: new Date("2024-09-27T09:29:31.688Z"),
  displayName: "Dahlia30",
  id: "<id>",
  maxInputTokens: 411616,
  maxTokens: 945653,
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
| `type`                                                                                                     | [components.PublicAnthropicModelType](../../models/components/publicanthropicmodeltype.md)                 | :heavy_check_mark:                                                                                         | Object type.                                                                                               |
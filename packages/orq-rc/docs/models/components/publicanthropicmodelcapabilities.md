# PublicAnthropicModelCapabilities

## Example Usage

```typescript
import { PublicAnthropicModelCapabilities } from "@orq-ai/node/models/components";

let value: PublicAnthropicModelCapabilities = {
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
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `batch`                                                                                                                        | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md)                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `citations`                                                                                                                    | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md)                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `codeExecution`                                                                                                                | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md)                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `contextManagement`                                                                                                            | [components.PublicAnthropicContextManagementCapability](../../models/components/publicanthropiccontextmanagementcapability.md) | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `effort`                                                                                                                       | [components.PublicAnthropicEffortCapability](../../models/components/publicanthropiceffortcapability.md)                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `imageInput`                                                                                                                   | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md)                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `pdfInput`                                                                                                                     | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md)                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `structuredOutputs`                                                                                                            | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md)                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `thinking`                                                                                                                     | [components.PublicAnthropicThinkingCapability](../../models/components/publicanthropicthinkingcapability.md)                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
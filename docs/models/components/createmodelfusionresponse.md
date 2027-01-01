# CreateModelFusionResponse

## Example Usage

```typescript
import { CreateModelFusionResponse } from "@orq-ai/node/models/components";

let value: CreateModelFusionResponse = {
  modelFusion: {
    modelFusionId: "<id>",
    key: "<key>",
    modelRef: "<value>",
    panelModels: [
      "<value 1>",
    ],
    judgeModel: "<value>",
    synthesisMode: "MODEL_FUSION_SYNTHESIS_MODE_ANALYSIS",
    preset: "MODEL_FUSION_PRESET_SAFETY",
    webTools: false,
    maxToolCalls: 895151,
    feedRawToSynth: true,
    enabled: false,
    createdAt: new Date("2026-04-01T10:28:03.579Z"),
    updatedAt: new Date("2026-12-18T18:16:03.744Z"),
  },
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `modelFusion`                                                    | [components.ModelFusion](../../models/components/modelfusion.md) | :heavy_check_mark:                                               | N/A                                                              |
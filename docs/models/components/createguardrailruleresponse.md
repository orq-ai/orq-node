# CreateGuardrailRuleResponse

## Example Usage

```typescript
import { CreateGuardrailRuleResponse } from "@orq-ai/node/models/components";

let value: CreateGuardrailRuleResponse = {
  guardrailRule: {
    id: "<id>",
    createdAt: new Date("2025-03-12T11:14:29.261Z"),
    updatedAt: new Date("2026-03-10T03:23:30.774Z"),
    createdById: "<id>",
    updatedById: "<id>",
    projectId: "<id>",
    displayName: "Magali_Tillman55",
    description:
      "astonishing following ponder vastly meanwhile scent aside pfft",
    enabled: true,
    guardrails: [
      {
        id: "<id>",
        executeOn: "<value>",
      },
    ],
    plugins: [
      {},
    ],
  },
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `guardrailRule`                                                      | [components.GuardrailRule](../../models/components/guardrailrule.md) | :heavy_check_mark:                                                   | N/A                                                                  |
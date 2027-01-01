# UpdateAlertResponse

## Example Usage

```typescript
import { UpdateAlertResponse } from "@orq-ai/node/models/components";

let value: UpdateAlertResponse = {
  alert: {
    alertId: "<id>",
    displayName: "Keon95",
    description: "intellect switchboard excepting worse versus",
    projectId: "<id>",
    signal: "errors",
    query: {
      metric: "<value>",
    },
    condition: {
      comparator: "eq",
      threshold: 3752.27,
      window: "30m",
      interval: "1d",
    },
    notifierIds: [
      "<value 1>",
    ],
    enabled: false,
    status: "ok",
    createdAt: new Date("2027-01-01T00:18:43.885Z"),
    updatedAt: new Date("2025-12-03T04:50:04.001Z"),
    createdById: "<id>",
    updatedById: "<id>",
    scope: "ALERT_SCOPE_WORKSPACE",
  },
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `alert`                                              | [components.Alert](../../models/components/alert.md) | :heavy_check_mark:                                   | Updated alert.                                       |
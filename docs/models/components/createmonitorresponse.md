# CreateMonitorResponse

## Example Usage

```typescript
import { CreateMonitorResponse } from "@orq-ai/node/models/components";

let value: CreateMonitorResponse = {
  monitor: {
    monitorId: "<id>",
    displayName: "Tiara48",
    description: "mobility supplier satirise beside bludgeon",
    projectId: "<id>",
    widgets: [],
    presetKey: "<value>",
    createdAt: new Date("2025-06-23T12:10:49.598Z"),
    updatedAt: new Date("2026-05-11T09:28:08.917Z"),
    createdById: "<id>",
    updatedById: "<id>",
  },
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `monitor`                                                | [components.Monitor](../../models/components/monitor.md) | :heavy_check_mark:                                       | Newly created monitor.                                   |
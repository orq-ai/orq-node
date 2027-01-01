# AuditLogDestinationReplayRequest

## Example Usage

```typescript
import { AuditLogDestinationReplayRequest } from "@orq-ai/node/models/operations";

let value: AuditLogDestinationReplayRequest = {
  destinationId: "<id>",
  replayAuditLogDeliveriesRequest: {
    from: new Date("2026-07-31T13:02:06.750Z"),
    to: new Date("2025-11-21T16:16:09.571Z"),
  },
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `destinationId`                                                                                          | *string*                                                                                                 | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `replayAuditLogDeliveriesRequest`                                                                        | [components.ReplayAuditLogDeliveriesRequest](../../models/components/replayauditlogdeliveriesrequest.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
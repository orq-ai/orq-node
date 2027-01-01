# ReplayAuditLogDeliveriesRequest

## Example Usage

```typescript
import { ReplayAuditLogDeliveriesRequest } from "@orq-ai/node/models/components";

let value: ReplayAuditLogDeliveriesRequest = {
  from: new Date("2026-06-07T06:41:51.703Z"),
  to: new Date("2025-04-29T11:00:33.447Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `from`                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Required. Start of the window (inclusive).                                                    |
| `to`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Required. End of the window (exclusive). The window may span at most 31 days.                 |
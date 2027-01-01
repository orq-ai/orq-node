# GetLogContextRequest

## Example Usage

```typescript
import { GetLogContextRequest } from "@orq-ai/node/models/operations";

let value: GetLogContextRequest = {
  id: "<id>",
  getLogContextRequest: {
    from: new Date("2026-06-07T06:31:14.388Z"),
    to: new Date("2027-10-18T11:56:53.378Z"),
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `getLogContextRequest`                                                             | [components.GetLogContextRequest](../../models/components/getlogcontextrequest.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
# GetSandboxCommandRequest

## Example Usage

```typescript
import { GetSandboxCommandRequest } from "@orq-ai/node/models/operations";

let value: GetSandboxCommandRequest = {
  sandboxId: "<id>",
  commandId: "<id>",
};
```

## Fields

| Field                                                                 | Type                                                                  | Required                                                              | Description                                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `sandboxId`                                                           | *string*                                                              | :heavy_check_mark:                                                    | N/A                                                                   |
| `commandId`                                                           | *string*                                                              | :heavy_check_mark:                                                    | N/A                                                                   |
| `lastEventID`                                                         | *number*                                                              | :heavy_minus_sign:                                                    | Last event received when reconnecting with Accept: text/event-stream. |
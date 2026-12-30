# WriteSandboxCommandInputRequest

## Example Usage

```typescript
import { WriteSandboxCommandInputRequest } from "@orq-ai/node/models/operations";

let value: WriteSandboxCommandInputRequest = {
  sandboxId: "<id>",
  commandId: "<id>",
  writeSandboxCommandInputRequest: {
    sequence: 389131,
  },
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `sandboxId`                                                                                              | *string*                                                                                                 | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `commandId`                                                                                              | *string*                                                                                                 | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `writeSandboxCommandInputRequest`                                                                        | [components.WriteSandboxCommandInputRequest](../../models/components/writesandboxcommandinputrequest.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
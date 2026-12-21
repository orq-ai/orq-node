# ListSandboxCommandsResponse

## Example Usage

```typescript
import { ListSandboxCommandsResponse } from "@orq-ai/node/models/components";

let value: ListSandboxCommandsResponse = {
  data: [
    {
      id: "<id>",
      sandboxId: "<id>",
      state: "interrupted",
      createdAt: new Date("2025-01-02T09:07:13.763Z"),
    },
  ],
  hasMore: false,
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `data`                                                                   | [components.SandboxCommand](../../models/components/sandboxcommand.md)[] | :heavy_check_mark:                                                       | N/A                                                                      |
| `hasMore`                                                                | *boolean*                                                                | :heavy_check_mark:                                                       | N/A                                                                      |
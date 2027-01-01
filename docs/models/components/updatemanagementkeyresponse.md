# UpdateManagementKeyResponse

## Example Usage

```typescript
import { UpdateManagementKeyResponse } from "@orq-ai/node/models/components";

let value: UpdateManagementKeyResponse = {
  managementKey: {
    managementKeyId: "<id>",
    name: "<value>",
    permissionMode: "MANAGEMENT_PERMISSION_MODE_READ_ONLY",
    tokenPrefix: "<value>",
    status: "MANAGEMENT_KEY_STATUS_REVOKED",
    createdAt: new Date("2027-03-19T15:38:34.638Z"),
    updatedAt: new Date("2025-01-05T06:46:28.078Z"),
  },
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `managementKey`                                                      | [components.ManagementKey](../../models/components/managementkey.md) | :heavy_check_mark:                                                   | Updated management-key.                                              |
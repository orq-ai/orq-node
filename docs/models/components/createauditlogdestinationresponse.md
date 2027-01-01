# CreateAuditLogDestinationResponse

## Example Usage

```typescript
import { CreateAuditLogDestinationResponse } from "@orq-ai/node/models/components";

let value: CreateAuditLogDestinationResponse = {
  destination: {
    id: "<id>",
    displayName: "Kailey_Becker-Parisian76",
    url: "https://putrid-parade.name",
    status: "AUDIT_LOG_DESTINATION_STATUS_ACTIVE",
    createdAt: new Date("2027-02-06T14:12:04.347Z"),
    updatedAt: new Date("2027-11-06T10:26:11.882Z"),
  },
  signingSecret: "<value>",
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `destination`                                                                            | [components.AuditLogDestination](../../models/components/auditlogdestination.md)         | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `signingSecret`                                                                          | *string*                                                                                 | :heavy_check_mark:                                                                       | Signing secret for verifying deliveries. Shown only in this response; store it securely. |
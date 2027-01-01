# CreateNotifierResponse

## Example Usage

```typescript
import { CreateNotifierResponse } from "@orq-ai/node/models/components";

let value: CreateNotifierResponse = {
  notifier: {
    type: "NOTIFIER_TYPE_SLACK_WEBHOOK",
    incomingWebhookUrl: "https://extroverted-roadway.net/",
    id: "<id>",
    displayName: "Jay_Von-Shanahan",
    createdAt: new Date("2026-01-19T20:46:41.161Z"),
    updatedAt: new Date("2025-06-07T02:17:04.880Z"),
  },
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `notifier`                                                                                                     | *components.Notifier*                                                                                          | :heavy_check_mark:                                                                                             | Notifier resource. The destination field present on the resource depends on `type` and is captured in `oneOf`. |
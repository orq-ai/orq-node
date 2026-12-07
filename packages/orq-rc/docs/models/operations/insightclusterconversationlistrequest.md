# InsightClusterConversationListRequest

## Example Usage

```typescript
import { InsightClusterConversationListRequest } from "@orq-ai/node/models/operations";

let value: InsightClusterConversationListRequest = {
  insightId: "<id>",
  runId: "<id>",
  clusterId: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `insightId`        | *string*           | :heavy_check_mark: | N/A                |
| `runId`            | *string*           | :heavy_check_mark: | N/A                |
| `clusterId`        | *string*           | :heavy_check_mark: | N/A                |
| `limit`            | *number*           | :heavy_minus_sign: | N/A                |
| `startingAfter`    | *string*           | :heavy_minus_sign: | N/A                |
| `endingBefore`     | *string*           | :heavy_minus_sign: | N/A                |
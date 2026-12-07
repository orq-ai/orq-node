# PreviewInsightCandidatesResponse

## Example Usage

```typescript
import { PreviewInsightCandidatesResponse } from "@orq-ai/node/models/components";

let value: PreviewInsightCandidatesResponse = {};
```

## Fields

| Field                                                                                                             | Type                                                                                                              | Required                                                                                                          | Description                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `conversationCount`                                                                                               | *number*                                                                                                          | :heavy_minus_sign:                                                                                                | N/A                                                                                                               |
| `traceCount`                                                                                                      | *number*                                                                                                          | :heavy_minus_sign:                                                                                                | N/A                                                                                                               |
| `selectedConversationCount`                                                                                       | *number*                                                                                                          | :heavy_minus_sign:                                                                                                | N/A                                                                                                               |
| `estimatedMaxCostUsd`                                                                                             | *number*                                                                                                          | :heavy_minus_sign:                                                                                                | Upper bound in USD for analyzing selected_conversation_count conversations. Absent when a model price is unknown. |
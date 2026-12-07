# InsightSignalStats

Deterministic trace signals aggregated over conversations. Rates are 0-1.

## Example Usage

```typescript
import { InsightSignalStats } from "@orq-ai/node/models/components";

let value: InsightSignalStats = {};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `conversationCount`                                                  | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `averageToolCalls`                                                   | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `toolErrorRate`                                                      | *number*                                                             | :heavy_minus_sign:                                                   | Unset when no conversation recorded a tool execution span.           |
| `loopRate`                                                           | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `terminalAnswerRate`                                                 | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `averageAutonomousSteps`                                             | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `averageTurns`                                                       | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `averageWallTimeMs`                                                  | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `averageToolTimeMs`                                                  | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `averageTotalTokens`                                                 | *number*                                                             | :heavy_minus_sign:                                                   | Unset when the conversations were fetched before usage was recorded. |
| `averageCostUsd`                                                     | *number*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
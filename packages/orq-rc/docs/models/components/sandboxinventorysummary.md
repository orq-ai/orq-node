# SandboxInventorySummary

## Example Usage

```typescript
import { SandboxInventorySummary } from "@orq-ai/node/models/components";

let value: SandboxInventorySummary = {
  bucketHours: 745909,
  buckets: [],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `bucketHours`                                                                            | *number*                                                                                 | :heavy_check_mark:                                                                       | Width of each UTC creation time bucket in hours.                                         |
| `buckets`                                                                                | [components.SandboxInventoryBucket](../../models/components/sandboxinventorybucket.md)[] | :heavy_check_mark:                                                                       | Nonempty buckets of retained sandboxes by creation time and current state.               |
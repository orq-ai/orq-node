# ListSandboxesResponse

## Example Usage

```typescript
import { ListSandboxesResponse } from "@orq-ai/node/models/components";

let value: ListSandboxesResponse = {
  data: [],
  hasMore: false,
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `data`                                                                                   | [components.Sandbox](../../models/components/sandbox.md)[]                               | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `hasMore`                                                                                | *boolean*                                                                                | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `summary`                                                                                | [components.SandboxInventorySummary](../../models/components/sandboxinventorysummary.md) | :heavy_minus_sign:                                                                       | Null unless include_summary is true.                                                     |
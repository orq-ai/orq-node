# WriteSandboxCommandInputResponse

## Example Usage

```typescript
import { WriteSandboxCommandInputResponse } from "@orq-ai/node/models/components";

let value: WriteSandboxCommandInputResponse = {
  nextSequence: 246577,
};
```

## Fields

| Field                                                                                                             | Type                                                                                                              | Required                                                                                                          | Description                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `nextSequence`                                                                                                    | *number*                                                                                                          | :heavy_check_mark:                                                                                                | Sequence for the next write. The sandbox queued the bytes. Read the script's output to confirm it processed them. |
# RetrieveRealtimeModelRequest

## Example Usage

```typescript
import { RetrieveRealtimeModelRequest } from "@orq-ai/node/models/operations";

let value: RetrieveRealtimeModelRequest = {
  modelId: "meta/muse-realtime-voice-1.0",
};
```

## Fields

| Field                                       | Type                                        | Required                                    | Description                                 | Example                                     |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| `modelId`                                   | *string*                                    | :heavy_check_mark:                          | Realtime model ID in provider/model format. | meta/muse-realtime-voice-1.0                |
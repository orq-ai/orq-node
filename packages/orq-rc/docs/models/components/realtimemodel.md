# RealtimeModel

## Example Usage

```typescript
import { RealtimeModel } from "@orq-ai/node/models/components";

let value: RealtimeModel = {
  created: 248280,
  defaultProtocol: "<value>",
  id: "meta/muse-realtime-voice-1.0",
  inputModalities: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  object: "model",
  outputModalities: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  ownedBy: "<value>",
  protocolOptions: [
    "<value 1>",
    "<value 2>",
  ],
  requiresProviderKey: false,
  supportsTools: false,
  supportsWebrtc: false,
};
```

## Fields

| Field                                                                                                                     | Type                                                                                                                      | Required                                                                                                                  | Description                                                                                                               | Example                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `created`                                                                                                                 | *number*                                                                                                                  | :heavy_check_mark:                                                                                                        | Unix timestamp in seconds when the model was added.                                                                       |                                                                                                                           |
| `defaultProtocol`                                                                                                         | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Event format when the protocol query parameter is omitted.                                                                |                                                                                                                           |
| `id`                                                                                                                      | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Provider and model ID for the realtime WebSocket.                                                                         | meta/muse-realtime-voice-1.0                                                                                              |
| `inputModalities`                                                                                                         | *string*[]                                                                                                                | :heavy_check_mark:                                                                                                        | Input types across supported transports.                                                                                  |                                                                                                                           |
| `object`                                                                                                                  | [components.RealtimeModelObject](../../models/components/realtimemodelobject.md)                                          | :heavy_check_mark:                                                                                                        | N/A                                                                                                                       |                                                                                                                           |
| `outputModalities`                                                                                                        | *string*[]                                                                                                                | :heavy_check_mark:                                                                                                        | Output types, including speech transcripts.                                                                               |                                                                                                                           |
| `ownedBy`                                                                                                                 | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Provider of the realtime endpoint.                                                                                        |                                                                                                                           |
| `protocolOptions`                                                                                                         | *string*[]                                                                                                                | :heavy_check_mark:                                                                                                        | Accepted values for the optional protocol query parameter. An empty list means the model only accepts native events.      |                                                                                                                           |
| `requiresProviderKey`                                                                                                     | *boolean*                                                                                                                 | :heavy_check_mark:                                                                                                        | Whether the WebSocket route requires a workspace provider key. Direct Google WebRTC always needs a Google AI integration. |                                                                                                                           |
| `supportsTools`                                                                                                           | *boolean*                                                                                                                 | :heavy_check_mark:                                                                                                        | Accepts client function tools in session.update.                                                                          |                                                                                                                           |
| `supportsWebrtc`                                                                                                          | *boolean*                                                                                                                 | :heavy_check_mark:                                                                                                        | Accepts an SDP offer on the Live sessions endpoint.                                                                       |                                                                                                                           |
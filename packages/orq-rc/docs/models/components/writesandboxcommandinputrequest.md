# WriteSandboxCommandInputRequest

## Example Usage

```typescript
import { WriteSandboxCommandInputRequest } from "@orq-ai/node/models/components";

let value: WriteSandboxCommandInputRequest = {
  sequence: 389131,
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `sequence`                                                       | *number*                                                         | :heavy_check_mark:                                               | Start at zero and use next_sequence after each accepted write.   |
| `data`                                                           | *string*                                                         | :heavy_minus_sign:                                               | Base64 input, up to 16 KiB decoded. Required unless eof is true. |
| `eof`                                                            | *boolean*                                                        | :heavy_minus_sign:                                               | Close stdin after the final bytes.                               |
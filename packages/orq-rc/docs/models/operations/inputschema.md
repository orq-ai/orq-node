# InputSchema

JSON Schema describing the tool arguments.

## Example Usage

```typescript
import { InputSchema } from "@orq-ai/node/models/operations";

let value: InputSchema = {};
```

## Fields

| Field                         | Type                          | Required                      | Description                   |
| ----------------------------- | ----------------------------- | ----------------------------- | ----------------------------- |
| `properties`                  | Record<string, *any*>         | :heavy_minus_sign:            | Argument schema by name.      |
| `required`                    | *string*[]                    | :heavy_minus_sign:            | N/A                           |
| `type`                        | *string*                      | :heavy_minus_sign:            | Schema type, normally object. |
| `additionalProperties`        | Record<string, *any*>         | :heavy_minus_sign:            | N/A                           |
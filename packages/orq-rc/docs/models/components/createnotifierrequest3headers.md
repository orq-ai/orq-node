# CreateNotifierRequest3Headers

Optional generic webhook headers. Use nonblank names. Each value must be a string or an object with a boolean `secret` and a nonempty string `value`, such as `{ "secret": true, "value": "..." }`.

## Example Usage

```typescript
import { CreateNotifierRequest3Headers } from "@orq-ai/node/models/components";

let value: CreateNotifierRequest3Headers = {};
```

## Fields

| Field       | Type        | Required    | Description |
| ----------- | ----------- | ----------- | ----------- |
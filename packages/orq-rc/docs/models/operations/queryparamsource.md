# QueryParamSource

The 'workspace' filter includes workspace keys and keys with no recorded source. The 'router' filter selects legacy Router keys.

## Example Usage

```typescript
import { QueryParamSource } from "@orq-ai/node/models/operations";

let value: QueryParamSource = "router";
```

## Values

```typescript
"workspace" | "router"
```
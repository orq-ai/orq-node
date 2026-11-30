# ModelUpdateOpenAILikeAuthMode

Set to workload_federation with outbound_connection_id to authenticate with an outbound connection instead of the stored API key, which is then removed.

## Example Usage

```typescript
import { ModelUpdateOpenAILikeAuthMode } from "@orq-ai/node/models/operations";

let value: ModelUpdateOpenAILikeAuthMode = "workload_federation";
```

## Values

```typescript
"workload_federation"
```
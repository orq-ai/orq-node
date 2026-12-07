# RetrieveAgentRequestFallbackModelConfigurationReasoningEffort

Constrains effort on reasoning for [reasoning models](https://platform.openai.com/docs/guides/reasoning). Accepted values are `none`, `instant`, `minimal`, `low`, `medium`, `high`, `xhigh`, and `max`; the levels a model accepts depend on the model. `instant` is Inception-specific, `minimal` is OpenAI-specific, and `none` turns reasoning off on OpenAI gpt-5 models. Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response.

## Example Usage

```typescript
import { RetrieveAgentRequestFallbackModelConfigurationReasoningEffort } from "@orq-ai/node/models/operations";

let value: RetrieveAgentRequestFallbackModelConfigurationReasoningEffort =
  "low";
```

## Values

```typescript
"none" | "instant" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max"
```
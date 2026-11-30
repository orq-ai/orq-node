# CountAnthropicMessageTokensContent2

Content block. The type field selects the block, and provider-specific block types are forwarded unchanged.


## Supported Types

### `operations.CountAnthropicMessageTokens2Text`

```typescript
const value: operations.CountAnthropicMessageTokens2Text = {
  text: "<value>",
  type: "text",
};
```

### `operations.CountAnthropicMessageTokens2Image`

```typescript
const value: operations.CountAnthropicMessageTokens2Image = {
  source: {
    type: "base64",
  },
  type: "image",
};
```

### `operations.CountAnthropicMessageTokens2Document`

```typescript
const value: operations.CountAnthropicMessageTokens2Document = {
  source: {
    type: "text",
  },
  type: "document",
};
```

### `operations.TwoToolUse`

```typescript
const value: operations.TwoToolUse = {
  id: "<id>",
  name: "<value>",
  type: "tool_use",
};
```

### `operations.TwoToolResult`

```typescript
const value: operations.TwoToolResult = {
  toolUseId: "<id>",
  type: "tool_result",
};
```

### `operations.CountAnthropicMessageTokens2Thinking`

```typescript
const value: operations.CountAnthropicMessageTokens2Thinking = {
  thinking: "<value>",
  type: "thinking",
};
```

### `operations.TwoRedactedThinking`

```typescript
const value: operations.TwoRedactedThinking = {
  data: "<value>",
  type: "redacted_thinking",
};
```

### `operations.TwoProviderBlock`

```typescript
const value: operations.TwoProviderBlock = {
  type: "<value>",
};
```


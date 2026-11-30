# CreateAnthropicMessageContent2

Content block. The type field selects the block, and provider-specific block types are forwarded unchanged.


## Supported Types

### `operations.CreateAnthropicMessage2Text`

```typescript
const value: operations.CreateAnthropicMessage2Text = {
  text: "<value>",
  type: "text",
};
```

### `operations.CreateAnthropicMessage2Image`

```typescript
const value: operations.CreateAnthropicMessage2Image = {
  source: {
    type: "url",
  },
  type: "image",
};
```

### `operations.TwoDocument`

```typescript
const value: operations.TwoDocument = {
  source: {
    type: "base64",
  },
  type: "document",
};
```

### `operations.ToolUse`

```typescript
const value: operations.ToolUse = {
  id: "<id>",
  name: "<value>",
  type: "tool_use",
};
```

### `operations.ToolResult`

```typescript
const value: operations.ToolResult = {
  toolUseId: "<id>",
  type: "tool_result",
};
```

### `operations.TwoThinking`

```typescript
const value: operations.TwoThinking = {
  thinking: "<value>",
  type: "thinking",
};
```

### `operations.RedactedThinking`

```typescript
const value: operations.RedactedThinking = {
  data: "<value>",
  type: "redacted_thinking",
};
```

### `operations.ProviderBlock`

```typescript
const value: operations.ProviderBlock = {
  type: "<value>",
};
```


# CreateAnthropicMessageAnthropicContent

Output block. The type field selects the block.


## Supported Types

### `operations.ContentText`

```typescript
const value: operations.ContentText = {
  text: "<value>",
  type: "text",
};
```

### `operations.ContentThinking`

```typescript
const value: operations.ContentThinking = {
  thinking: "<value>",
  type: "thinking",
};
```

### `operations.ContentRedactedThinking`

```typescript
const value: operations.ContentRedactedThinking = {
  data: "<value>",
  type: "redacted_thinking",
};
```

### `operations.ContentToolUse`

```typescript
const value: operations.ContentToolUse = {
  id: "<id>",
  input: {
    "key": "<value>",
  },
  name: "<value>",
  type: "tool_use",
};
```

### `operations.ServerToolUse`

```typescript
const value: operations.ServerToolUse = {
  id: "<id>",
  input: {},
  name: "<value>",
  type: "server_tool_use",
};
```

### `operations.WebSearchToolResult`

```typescript
const value: operations.WebSearchToolResult = {
  toolUseId: "<id>",
  type: "web_search_tool_result",
};
```

### `operations.ToolSearchToolResult`

```typescript
const value: operations.ToolSearchToolResult = {
  toolUseId: "<id>",
  type: "tool_search_tool_result",
};
```

### `operations.Compaction`

```typescript
const value: operations.Compaction = {
  content: "<value>",
  type: "compaction",
};
```

### `operations.ContentProviderBlock`

```typescript
const value: operations.ContentProviderBlock = {
  type: "<value>",
};
```


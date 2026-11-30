# CountAnthropicMessageTokensToolChoice

Tool selection policy.


## Supported Types

### `operations.ToolChoiceAuto`

```typescript
const value: operations.ToolChoiceAuto = {
  type: "auto",
};
```

### `operations.ToolChoiceAny`

```typescript
const value: operations.ToolChoiceAny = {
  type: "any",
};
```

### `operations.ToolChoiceNone`

```typescript
const value: operations.ToolChoiceNone = {
  type: "none",
};
```

### `operations.ToolChoiceSpecificTool`

```typescript
const value: operations.ToolChoiceSpecificTool = {
  name: "<value>",
  type: "tool",
};
```


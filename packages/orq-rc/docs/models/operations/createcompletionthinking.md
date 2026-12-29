# CreateCompletionThinking

Configuration for the thinking mode capability. Set type to `adaptive` for models that support adaptive thinking, or `enabled` with `budget_tokens` for manual control.


## Supported Types

### `components.ThinkingConfigDisabledSchema`

```typescript
const value: components.ThinkingConfigDisabledSchema = {
  type: "disabled",
};
```

### `components.ThinkingConfigEnabledSchema`

```typescript
const value: components.ThinkingConfigEnabledSchema = {
  type: "enabled",
  budgetTokens: 4958.21,
};
```

### `components.ThinkingConfigAdaptiveSchema`

```typescript
const value: components.ThinkingConfigAdaptiveSchema = {
  type: "adaptive",
};
```

### `components.ThinkingConfigBetweenToolsSchema`

```typescript
const value: components.ThinkingConfigBetweenToolsSchema = {
  type: "between_tools",
};
```


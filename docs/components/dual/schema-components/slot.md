# 插槽 Schema

`type: "slot"`

## JSON 配置

```json
{
  "type": "slot",
  "name": "summary",
  "fallback": "默认摘要"
}
```

将 name 注册为 Vue 具名插槽或 React slots 键。未提供插槽时渲染 fallback。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `name` | 是 | `string` |
| `fallback` | 否 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

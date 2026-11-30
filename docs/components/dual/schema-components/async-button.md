# 异步按钮 Schema

`type: "asyncButton"`

## JSON 配置

```json
{
  "type": "asyncButton",
  "label": "保存",
  "action": "save",
  "pendingText": "保存中…"
}
```

action 返回 Promise，执行期间禁用按钮。失败时可用 errorAction 接收错误。

在 actions 中注册 save。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `action` | 是 | `string` |
| `errorAction` | 否 | `string` |
| `label` | 是 | `string` |
| `disabled` | 否 | `boolean` |
| `disabledFrom` | 否 | `string` |
| `pendingText` | 否 | `string` |
| `errorText` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

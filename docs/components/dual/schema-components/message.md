# 消息 Schema

`type: "message"`

## JSON 配置

```json
{
  "type": "message",
  "title": "草稿已保存",
  "tone": "success",
  "closeAction": "recordControl"
}
```

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `title` | 是 | `string` |
| `content` | 否 | `SchemaContent` |
| `tone` | 否 | `"neutral" \| "info" \| "success" \| "warning" \| "danger"` |
| `closable` | 否 | `boolean` |
| `closeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

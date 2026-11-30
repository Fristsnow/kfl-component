# 通知 Schema

`type: "notification"`

## JSON 配置

```json
{
  "type": "notification",
  "title": "本地测试完成",
  "tone": "info",
  "content": "组件构建已完成。"
}
```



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

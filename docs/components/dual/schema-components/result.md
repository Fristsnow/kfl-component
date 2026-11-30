# 结果 Schema

`type: "result"`

## JSON 配置

```json
{
  "type": "result",
  "title": "保存成功",
  "description": "变更已记录。",
  "tone": "success"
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
| `description` | 否 | `string` |
| `tone` | 否 | `Tone` |
| `children` | 否 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

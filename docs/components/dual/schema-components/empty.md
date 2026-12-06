# 空状态 Schema

`type: "empty"`

## JSON 配置

```json
{
  "type": "empty",
  "title": "暂无待办",
  "description": "新任务将显示在这里。"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `title` | 否 | `string` |
| `description` | 否 | `string` |
| `children` | 否 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

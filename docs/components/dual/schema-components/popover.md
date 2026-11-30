# 弹出内容 Schema

`type: "popover"`

## JSON 配置

```json
{
  "type": "popover",
  "label": "打开说明",
  "title": "操作说明",
  "children": "内容由 JSON 配置生成。"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `label` | 是 | `string` |
| `title` | 否 | `string` |
| `children` | 是 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

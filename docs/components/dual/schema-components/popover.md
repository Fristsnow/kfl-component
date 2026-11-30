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
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `title` | 否 | `string` |
| `children` | 是 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

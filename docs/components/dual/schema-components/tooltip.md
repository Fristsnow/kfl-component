# 文字提示 Schema

`type: "tooltip"`

## JSON 配置

```json
{
  "type": "tooltip",
  "text": "支持鼠标悬停和键盘聚焦",
  "children": "帮助提示"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `text` | 是 | `string` |
| `children` | 是 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

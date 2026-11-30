# 粘性容器 Schema

`type: "affix"`

## JSON 配置

```json
{
  "type": "affix",
  "offset": 0,
  "children": {
    "type": "alert",
    "title": "固定提示",
    "tone": "success"
  }
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `children` | 是 | `SchemaContent` |
| `offset` | 否 | `number` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

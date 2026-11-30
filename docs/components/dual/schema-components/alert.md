# 提示 Schema

`type: "alert"`

## JSON 配置

```json
{
  "type": "alert",
  "title": "这些组件由 JSON 渲染",
  "children": "切换分类后可以体验不同控件。",
  "tone": "info"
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
| `children` | 否 | `SchemaContent` |
| `tone` | 否 | `Tone` |
| `closable` | 否 | `boolean` |
| `closeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

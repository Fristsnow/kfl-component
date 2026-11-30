# 卡片 Schema

`type: "card"`

## JSON 配置

```json
{
  "type": "card",
  "title": "交付记录",
  "children": "当前有两项任务。",
  "footer": {
    "type": "slot",
    "name": "actions",
    "fallback": "暂无操作"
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
| `title` | 否 | `string` |
| `subtitle` | 否 | `string` |
| `children` | 是 | `SchemaContent` |
| `footer` | 否 | `SchemaContent` |
| `bordered` | 否 | `boolean` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

# 滚动容器 Schema

`type: "scrollbar"`

## JSON 配置

```json
{
  "type": "scrollbar",
  "label": "日志",
  "height": 160,
  "children": {
    "type": "slot",
    "name": "log",
    "fallback": "暂无日志"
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
| `label` | 是 | `string` |
| `height` | 否 | `number` |
| `children` | 是 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

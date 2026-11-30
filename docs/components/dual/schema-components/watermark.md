# 水印 Schema

`type: "watermark"`

## JSON 配置

```json
{
  "type": "watermark",
  "text": "仅供测试",
  "children": {
    "type": "result",
    "title": "嵌套内容",
    "description": "水印叠加在配置内容上。"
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
| `text` | 是 | `string` |
| `opacity` | 否 | `number` |
| `children` | 是 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

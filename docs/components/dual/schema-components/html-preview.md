# HTML 预览 Schema

`type: "htmlPreview"`

## JSON 配置

```json
{
  "type": "htmlPreview",
  "title": "标题预览",
  "html": "<h1>项目说明</h1>",
  "height": 120
}
```

HTML 在禁止执行脚本的 iframe 沙箱中渲染，iframe 内样式由 html 字段提供。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `title` | 是 | `string` |
| `html` | 是 | `string` |
| `height` | 否 | `number` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

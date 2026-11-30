# 图片 Schema

`type: "image"`

## JSON 配置

```json
{
  "type": "image",
  "src": "/cover.jpg",
  "alt": "展厅入口",
  "fallbackSrc": "/placeholder.jpg",
  "width": 320,
  "height": 180
}
```

示例图片 URL 可替换为应用自己的资源。原图失败时加载 fallbackSrc。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `src` | 是 | `string` |
| `alt` | 是 | `string` |
| `fallbackSrc` | 否 | `string` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `fit` | 否 | `"cover" \| "contain" \| "fill" \| "none" \| "scale-down"` |
| `loading` | 否 | `"lazy" \| "eager"` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

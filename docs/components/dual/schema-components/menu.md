# 菜单 Schema

`type: "menu"`

## JSON 配置

```json
{
  "type": "menu",
  "label": "工作区",
  "items": [
    {
      "id": "overview",
      "label": "概览"
    },
    {
      "id": "reports",
      "label": "报告"
    },
    {
      "id": "settings",
      "label": "设置",
      "disabled": true
    }
  ],
  "layout": "horizontal",
  "changeAction": "recordControl"
}
```

在 actions 中注册 recordControl。将 layout 设为 vertical 即可切换成垂直菜单。未设置 layout 时沿用 horizontal，两个字段均省略时默认垂直。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly TreeItem[]` |
| `selected` | 否 | `string` |
| `defaultSelected` | 否 | `string` |
| `layout` | 否 | `horizontal` 或 `vertical` |
| `horizontal` | 否 | `boolean`，兼容旧配置 |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

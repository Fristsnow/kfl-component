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
  "horizontal": true,
  "changeAction": "recordControl"
}
```

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly Item[]` |
| `selected` | 否 | `string` |
| `defaultSelected` | 否 | `string` |
| `horizontal` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

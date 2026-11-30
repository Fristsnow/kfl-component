# 弹窗与抽屉 Schema

`type: "overlay"`

## JSON 配置

```json
{
  "type": "overlay",
  "title": "任务详情",
  "variant": "drawer",
  "openFrom": "detailsOpen",
  "changeAction": "setDetailsOpen",
  "children": {
    "type": "slot",
    "name": "details",
    "fallback": "任务详情"
  }
}
```

openFrom 读取 data。关闭时 changeAction 收到 value 为 false。

在 actions 中注册 setDetailsOpen。在 data 中提供 detailsOpen。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `title` | 是 | `string` |
| `titleFrom` | 否 | `string` |
| `variant` | 否 | `"dialog" \| "drawer"` |
| `open` | 否 | `boolean` |
| `openFrom` | 否 | `string` |
| `changeAction` | 是 | `string` |
| `closeOnBackdrop` | 否 | `boolean` |
| `children` | 否 | `SchemaContent` |
| `footer` | 否 | `SchemaContent` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

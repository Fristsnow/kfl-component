# 瀑布流 Schema

`type: "waterfall"`

## JSON 配置

```json
{
  "type": "waterfall",
  "minColumnWidth": 180,
  "gap": 12,
  "pageSize": 5,
  "loadAction": "getCards",
  "itemSlot": "card"
}
```

加载回调从 value 读取 page、pageSize 和 signal，返回 { items, hasMore }。itemSlot 收到 item。

在 actions 中注册 getCards。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `minColumnWidth` | 否 | `number` |
| `gap` | 否 | `number` |
| `children` | 否 | `SchemaContent` |
| `loadAction` | 否 | `string` |
| `pageSize` | 否 | `number` |
| `itemSlot` | 否 | `string` |
| `loadText` | 否 | `string` |
| `pendingText` | 否 | `string` |
| `endText` | 否 | `string` |
| `errorText` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

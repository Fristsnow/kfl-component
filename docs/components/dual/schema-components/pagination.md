# 分页 Schema

`type: "pagination"`

## JSON 配置

```json
{
  "type": "pagination",
  "total": 42,
  "pageSize": 10,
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
| `total` | 是 | `number` |
| `pageSize` | 否 | `number` |
| `defaultPage` | 否 | `number` |
| `page` | 否 | `number` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

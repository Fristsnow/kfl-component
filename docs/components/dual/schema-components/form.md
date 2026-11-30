# 表单 Schema

`type: "form"`

## JSON 配置

```json
{
  "type": "form",
  "fields": [
    {
      "name": "email",
      "label": "邮箱",
      "type": "email",
      "required": true
    }
  ],
  "values": {
    "email": ""
  },
  "submitAction": "saveForm"
}
```

submitAction 收到 value 字段中的表单数据。valuesFrom 可让应用控制字段值。

在 actions 中注册 saveForm。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `fields` | 是 | `readonly FormField[]` |
| `values` | 否 | `FormValues` |
| `valuesFrom` | 否 | `string` |
| `changeAction` | 否 | `string` |
| `submitAction` | 是 | `string` |
| `submitText` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

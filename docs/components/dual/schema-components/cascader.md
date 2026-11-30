# 级联选择 Schema

`type: "cascader"`

## JSON 配置

```json
{
  "type": "cascader",
  "label": "选择城市",
  "items": [
    {
      "id": "sh",
      "label": "上海",
      "children": [
        {
          "id": "pd",
          "label": "浦东"
        }
      ]
    }
  ],
  "changeAction": "selectRegion"
}
```

在 actions 中注册 selectRegion。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly Item[]` |
| `value` | 否 | `readonly string[]` |
| `defaultValue` | 否 | `readonly string[]` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

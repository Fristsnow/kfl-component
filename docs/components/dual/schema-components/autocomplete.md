# 自动完成 Schema

`type: "autocomplete"`

## JSON 配置

```json
{
  "type": "autocomplete",
  "label": "搜索团队",
  "options": [
    {
      "value": "design",
      "label": "设计"
    },
    {
      "value": "development",
      "label": "研发"
    },
    {
      "value": "qa",
      "label": "测试"
    }
  ],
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
| `options` | 是 | `readonly Option[]` |
| `value` | 否 | `string` |
| `defaultValue` | 否 | `string` |
| `placeholder` | 否 | `string` |
| `disabled` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

# 统计数值 Schema

`type: "statistic"`

## JSON 配置

```json
{
  "type": "statistic",
  "label": "平均处理时间",
  "value": 2.4,
  "precision": 1,
  "suffix": " 天"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `value` | 是 | `string \| number` |
| `precision` | 否 | `number` |
| `prefix` | 否 | `string` |
| `suffix` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

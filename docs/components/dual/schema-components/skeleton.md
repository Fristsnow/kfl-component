# 骨架屏 Schema

`type: "skeleton"`

## JSON 配置

```json
{
  "type": "skeleton",
  "avatar": true,
  "lines": 4
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `lines` | 否 | `number` |
| `label` | 否 | `string` |
| `avatar` | 否 | `boolean` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

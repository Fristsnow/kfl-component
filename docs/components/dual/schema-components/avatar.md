# 头像 Schema

`type: "avatar"`

## JSON 配置

```json
{
  "type": "avatar",
  "name": "林文",
  "src": "/missing-avatar.png",
  "size": 48
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `name` | 是 | `string` |
| `src` | 否 | `string` |
| `size` | 否 | `number` |
| `shape` | 否 | `"circle" \| "square"` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

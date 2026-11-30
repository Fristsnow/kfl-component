# 链接 Schema

`type: "link"`

## JSON 配置

```json
{
  "type": "link",
  "label": "返回任务页",
  "href": "/components"
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `href` | 是 | `string` |
| `label` | 是 | `string` |
| `newTab` | 否 | `boolean` |
| `underline` | 否 | `boolean` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

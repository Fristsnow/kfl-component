# 文件选择 Schema

`type: "upload"`

## JSON 配置

```json
{
  "type": "upload",
  "label": "选择附件",
  "accept": "image/*,.pdf,.txt",
  "multiple": true,
  "changeAction": "recordControl"
}
```

changeAction 收到 value 为 File 数组。网络上传由应用执行。

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `accept` | 否 | `string` |
| `multiple` | 否 | `boolean` |
| `disabled` | 否 | `boolean` |
| `changeAction` | 否 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

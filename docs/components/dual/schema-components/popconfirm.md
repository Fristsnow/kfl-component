# 气泡确认 Schema

`type: "popconfirm"`

## JSON 配置

```json
{
  "type": "popconfirm",
  "label": "提交变更",
  "title": "确认提交这项变更？",
  "action": "recordControl"
}
```

确认后调用 action。取消或按 Esc 关闭。

在 actions 中注册 recordControl。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `label` | 是 | `string` |
| `title` | 是 | `string` |
| `content` | 否 | `SchemaContent` |
| `confirmText` | 否 | `string` |
| `cancelText` | 否 | `string` |
| `action` | 是 | `string` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

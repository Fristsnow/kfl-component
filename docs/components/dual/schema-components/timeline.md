# 时间线 Schema

`type: "timeline"`

## JSON 配置

```json
{
  "type": "timeline",
  "items": [
    {
      "title": "创建任务",
      "time": "09:10",
      "tone": "info",
      "content": "获取任务配置。"
    },
    {
      "title": "完成验收",
      "time": "15:30",
      "tone": "success",
      "content": {
        "type": "typography",
        "text": "已通过检查。"
      }
    }
  ]
}
```



## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `key` | 否 | `string` |
| `anchorId` | 否 | `string` |
| `appearance` | 否 | `SchemaAppearance` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `items` | 是 | `readonly { title: string; time?: string; tone?: Tone; content?: SchemaContent; }[]` |
| `reverse` | 否 | `boolean` |

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)

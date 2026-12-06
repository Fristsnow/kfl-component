# Space 间距 Schema

```json
{
  "type": "space",
  "gap": 12,
  "children": [
    {
      "type": "tag",
      "label": "待处理"
    },
    {
      "type": "tag",
      "label": "已确认"
    }
  ]
}
```

通过 `children` 配置子节点。按钮动作须在 `actions` 中注册。

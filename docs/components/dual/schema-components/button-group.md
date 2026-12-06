# ButtonGroup 按钮组 Schema

```json
{
  "type": "buttonGroup",
  "label": "任务操作",
  "children": [
    {
      "type": "button",
      "label": "刷新",
      "action": "recordControl"
    },
    {
      "type": "button",
      "label": "导出",
      "action": "recordControl"
    }
  ]
}
```

通过 `children` 配置子节点。按钮动作须在 `actions` 中注册。

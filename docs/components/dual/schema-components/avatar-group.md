# AvatarGroup 头像组 Schema

```json
{
  "type": "avatarGroup",
  "label": "项目成员",
  "max": 2,
  "children": [
    {
      "type": "avatar",
      "name": "林文"
    },
    {
      "type": "avatar",
      "name": "周宁"
    },
    {
      "type": "avatar",
      "name": "苏琪"
    }
  ]
}
```

通过 `children` 配置子节点。按钮动作须在 `actions` 中注册。

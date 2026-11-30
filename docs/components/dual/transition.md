# Transition 过渡

为任意内容提供 `fade` 淡入淡出、`slide` 垂直滑动和 `collapse` 高度折叠。内容保持挂载，隐藏时无法交互。动效遵循系统的「减少动态效果」设置。

```json
{
  "type": "transition",
  "showFrom": "detailsOpen",
  "effect": "collapse",
  "duration": 240,
  "children": { "type": "slot", "name": "details", "fallback": "可展开的内容" }
}
```

通过 `data.detailsOpen` 控制显示状态，或用静态 `show`。时长单位为毫秒，默认 180。

Vue 也可以使用 `<Transition :show="open" effect="collapse">内容</Transition>`。React 对应 `<Transition show={open} effect="collapse">内容</Transition>`。两个版本都从 KFL 的框架入口按需导入。

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "transition",
  "showFrom": "detailsOpen",
  "effect": "collapse",
  "duration": 240,
  "children": "详情内容"
}
```

在 data 中提供 detailsOpen。 [完整 Schema 字段](./schema-components/transition)。

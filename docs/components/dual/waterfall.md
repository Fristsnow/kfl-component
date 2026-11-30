<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# Waterfall 瀑布流

用 CSS 多列布局展示高度不一的内容，列数随可用宽度调整。阅读顺序沿各列从上到下，适合图文卡片或图片集。

## 在线示例

<DualDemo demo="waterfall" />

## Vue

```vue
<script setup>
import { Waterfall } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
const cards = [{ id: 1, title: '短笔记', height: 80 }, { id: 2, title: '长笔记', height: 160 }]
</script>

<template>
  <Waterfall :min-column-width="180" :gap="12">
    <article v-for="card in cards" :key="card.id" :style="{ minHeight: card.height + 'px' }">
      {{ card.title }}
    </article>
  </Waterfall>
</template>
```

## React

```tsx
import { Waterfall } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

const cards = [{ id: 1, title: '短笔记', height: 80 }, { id: 2, title: '长笔记', height: 160 }]

export default function Example() {
  return <Waterfall minColumnWidth={180} gap={12}>
    {cards.map(card => <article key={card.id} style={{ minHeight: card.height }}>{card.title}</article>)}
  </Waterfall>
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `minColumnWidth` | `number` | 首选列宽，默认 220 px。空间较窄时列可以收缩 |
| `gap` | `number` | 列间与卡片间距，默认 16 px |
| 内容 | Vue 默认插槽，React `children` | 每张卡片使用一个块级根元素，列表项设置稳定的 key |


## 异步分页加载

```json
{
  "type": "waterfall",
  "pageSize": 5,
  "loadAction": "getCards",
  "itemSlot": "card",
  "loadText": "加载更多",
  "endText": "没有更多卡片"
}
```

首次点击从第 1 页开始，后续结果追加到已有卡片。动作上下文中的 `value` 是 `{ page, pageSize, signal }`，动作需返回 `{ items, hasMore }`。插槽接收 `item`，用于渲染卡片。可以同时提供初始 `children`。请求中按钮禁用，出错后可重试该页，卸载时取消当前请求。直用组件时用 `loadPage` 与 `renderItem`，Vue 还可以使用 `#item` 插槽。

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "waterfall",
  "minColumnWidth": 180,
  "gap": 12,
  "pageSize": 5,
  "loadAction": "getCards",
  "itemSlot": "card"
}
```

在 actions 中注册 getCards。 [完整 Schema 字段](./schema-components/waterfall)。

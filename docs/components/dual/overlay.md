<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# Overlay 弹窗与抽屉

同一个组件通过 `variant` 切换居中弹窗和右侧抽屉。打开时使用浏览器原生模态对话框，支持焦点管理和 Esc 关闭。

## 在线示例

<DualDemo demo="overlay" />

## Vue

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Overlay } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
const open = ref(false)
</script>

<template>
  <button type="button" @click="open = true">打开详情</button>
  <Overlay :open="open" title="任务详情" variant="drawer" :on-open-change="next => open = next">
    <p>检查发布清单。</p>
    <template #footer><button type="button" @click="open = false">完成</button></template>
  </Overlay>
</template>
```

## React

```tsx
import { useState } from 'react'
import { Overlay } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

export default function Example() {
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" onClick={() => setOpen(true)}>打开详情</button>
    <Overlay open={open} title="任务详情" variant="drawer" onOpenChange={setOpen}
      footer={<button type="button" onClick={() => setOpen(false)}>完成</button>}>
      <p>检查发布清单。</p>
    </Overlay>
  </>
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `open` | `boolean` | 受控状态，必填 |
| `title` | `string` | 可访问标题，必填 |
| `onOpenChange` | `(open: boolean) => void` | 必填。关闭按钮、Esc 或可关闭遮罩会传入 `false` |
| `variant` | `'dialog' \| 'drawer'` | 默认 `dialog`，`drawer` 从右侧显示 |
| `closeOnBackdrop` | `boolean` | 默认关闭点击遮罩退出 |
| 正文和页脚 | Vue 默认插槽和 `#footer`，React `children` 和 `footer` | 可以放入表单或其他组件 |

保持 `open` 与应用状态同步。点击遮罩关闭需要显式开启 `closeOnBackdrop`。

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "overlay",
  "title": "任务详情",
  "variant": "drawer",
  "openFrom": "detailsOpen",
  "changeAction": "setDetailsOpen",
  "children": {
    "type": "slot",
    "name": "details",
    "fallback": "任务详情"
  }
}
```

在 actions 中注册 setDetailsOpen。在 data 中提供 detailsOpen。 [完整 Schema 字段](./schema-components/overlay)。

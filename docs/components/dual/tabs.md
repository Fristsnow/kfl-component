<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# Tabs 选项卡

按 ID 切换面板。面板可渲染表格、表单或应用自己的组件。聚焦选项卡后可用左右方向键以及 Home、End 切换。

## 在线示例

<DualDemo demo="tabs" />

## Vue

```vue
<script setup lang="ts">
import { Tabs, AsyncButton } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
const items = [{ id: 'summary', label: '概览' }, { id: 'actions', label: '操作' }]
const refresh = async () => { await new Promise(resolve => setTimeout(resolve, 300)) }
</script>

<template>
  <Tabs :items="items" default-active-id="summary">
    <template #panel="{ id }">
      <p v-if="id === 'summary'">当前有 2 项任务。</p>
      <AsyncButton v-else :action="refresh">刷新</AsyncButton>
    </template>
  </Tabs>
</template>
```

## React

```tsx
import { Tabs, AsyncButton } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

const items = [{ id: 'summary', label: '概览' }, { id: 'actions', label: '操作' }]
const refresh = async () => { await new Promise(resolve => setTimeout(resolve, 300)) }

export default function Example() {
  return <Tabs items={items} defaultActiveId="summary" renderPanel={id =>
    id === 'summary' ? <p>当前有 2 项任务。</p> : <AsyncButton action={refresh}>刷新</AsyncButton>
  } />
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `items` | `readonly { id: string; label: string; disabled?: boolean }[]` | 必填。ID 唯一，键盘导航会跳过禁用项 |
| `activeId` | `string` | 受控选中项，和 `onActiveChange` 配合 |
| `defaultActiveId` | `string` | 非受控初始值，默认第一个可用项 |
| `onActiveChange` | `(id: string) => void` | 用户切换时调用 |
| 面板内容 | Vue `#panel="{ id }"` 或 `renderPanel`，React `renderPanel(id)` | 返回任意组件或内容 |

仅挂载当前面板的内容。需要跨面板切换保留表单值等状态时，将状态放在 Tabs 外层。

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "tabs",
  "defaultActiveId": "intro",
  "items": [
    {
      "id": "intro",
      "label": "概览",
      "content": "任务概览"
    },
    {
      "id": "detail",
      "label": "详情",
      "content": {
        "type": "slot",
        "name": "details"
      }
    }
  ]
}
```

 [完整 Schema 字段](./schema-components/tabs)。

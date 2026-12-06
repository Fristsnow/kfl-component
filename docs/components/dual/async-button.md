<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# AsyncButton 异步按钮

点击后等待 Promise 完成，执行期间禁用按钮，避免重复提交。出现错误时显示提示，用户可以再次尝试。

## 在线示例

<DualDemo demo="async-button" />

## Vue

```vue
<script setup>
import { AsyncButton } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'

async function save() {
  await new Promise(resolve => setTimeout(resolve, 600))
}
</script>

<template>
  <AsyncButton :action="save" pending-text="保存中…">保存</AsyncButton>
</template>
```

## React

```tsx
import { AsyncButton } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

async function save() {
  await new Promise(resolve => setTimeout(resolve, 600))
}

export default function Example() {
  return <AsyncButton action={save} pendingText="保存中…">保存</AsyncButton>
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `action` | `() => Promise<unknown>` | 必填。操作失败时抛出错误或返回被拒绝的 Promise |
| `onError` | `(error: unknown) => void` | 可选的错误回调，Vue 使用 `:on-error` |
| `disabled` | `boolean` | 外部禁用状态 |
| `pendingText` | `string` | 默认「处理中…」 |
| `errorText` | `string` | 默认「操作失败，请重试」 |
| 按钮内容 | Vue 默认插槽，React `children` | 默认「执行」 |

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "asyncButton",
  "label": "保存",
  "action": "save",
  "pendingText": "保存中…"
}
```

在 actions 中注册 save。 [完整 Schema 字段](./schema-components/async-button)。

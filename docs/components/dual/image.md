<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# Image 图片

支持原生懒加载、尺寸、裁剪和失败回退。原图失败后尝试备用图，两次加载都失败时显示替代文本。

## 在线示例

<DualDemo demo="image" />

## Vue

```vue
<script setup>
import { Image } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'
</script>

<template>
  <Image src="/cover.jpg" fallback-src="/placeholder.jpg" alt="展厅入口" :width="320" :height="180" />
</template>
```

## React

```tsx
import { Image } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

export default function Example() {
  return <Image src="/cover.jpg" fallbackSrc="/placeholder.jpg"
    alt="展厅入口" width={320} height={180} />
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `src` | `string` | 原图地址，必填 |
| `alt` | `string` | 替代文本，必填。纯装饰图片可用空字符串 |
| `fallbackSrc` | `string` | 备用图地址 |
| `width` / `height` | `number` | 图片尺寸，单位 px |
| `fit` | `'cover' \| 'contain' \| 'fill' \| 'none' \| 'scale-down'` | CSS object-fit，默认 `cover` |
| `loading` | `'lazy' \| 'eager'` | 默认 `lazy` |

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "image",
  "src": "/cover.jpg",
  "alt": "展厅入口",
  "fallbackSrc": "/placeholder.jpg",
  "width": 320,
  "height": 180
}
```

 [完整 Schema 字段](./schema-components/image)。

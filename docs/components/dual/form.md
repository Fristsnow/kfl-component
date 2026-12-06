<script setup>
import DualDemo from '../../.vitepress/demos/DualDemo.vue'
</script>

# Form 表单

根据字段配置渲染表单，使用浏览器原生必填和邮箱格式校验。应用持有表单数据，可在提交回调中调用自己的接口。

## 在线示例

<DualDemo demo="form" />

## Vue

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Form, type FormField, type FormValues } from 'kfl-ui/vue'
import 'kfl-ui/styles.css'

const fields: FormField[] = [{ name: 'email', label: '邮箱', type: 'email', required: true }]
const values = ref<FormValues>({ email: '' })
const submit = (data: FormValues) => console.log(data)
</script>

<template>
  <Form :fields="fields" :values="values"
    :on-values-change="next => values = next" :on-submit="submit" />
</template>
```

## React

```tsx
import { useState } from 'react'
import { Form, type FormField, type FormValues } from 'kfl-ui/react'
import 'kfl-ui/styles.css'

const fields: FormField[] = [{ name: 'email', label: '邮箱', type: 'email', required: true }]

export default function Example() {
  const [values, setValues] = useState<FormValues>({ email: '' })
  return <Form fields={fields} values={values}
    onValuesChange={setValues} onSubmit={data => console.log(data)} />
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `fields` | `readonly FormField[]` | 必填。字段包含唯一的 `name`、`label` 和可选的 `type`、`required`、`disabled` |
| `values` | `Record<string, string \| number \| boolean>` | 必填，按字段名索引 |
| `onValuesChange` | `(values) => void` | 必填。每次编辑传入一份新对象，把它存回应用状态 |
| `onSubmit` | `(values) => void` | 必填。通过浏览器校验后调用 |
| `submitText` | `string` | 默认「提交」 |

`type` 支持 `text`（默认）、`email`、`password`、`number`、`textarea`、`select`、`checkbox`。下拉框使用 `options: { label: string; value: string }[]`。数字字段清空后返回空字符串，复选框返回布尔值。

<!-- Schema component example -->
## Schema 配置示例

```json
{
  "type": "form",
  "fields": [
    {
      "name": "email",
      "label": "邮箱",
      "type": "email",
      "required": true
    }
  ],
  "values": {
    "email": ""
  },
  "submitAction": "saveForm"
}
```

在 actions 中注册 saveForm。 [完整 Schema 字段](./schema-components/form)。

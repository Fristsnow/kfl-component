<script setup lang="ts">
import { ref } from 'vue'
import { AsyncButton, Form, Image, Overlay, Table, Tabs, Waterfall } from '../../../packages/components/dual/vue'
import type { FormField, FormValues } from '../../../packages/components/dual/vue'
import '../../../src/styles.css'

defineProps<{ demo: string }>()
const rows = [{ id: 1, name: '设计评审', status: '待确认' }, { id: 2, name: '文档发布', status: '已完成' }]
const columns = [{ key: 'name', title: '任务' }, { key: 'status', title: '状态' }] as const
const fields: FormField[] = [
  { name: 'email', label: '邮箱', type: 'email', required: true },
  { name: 'team', label: '团队', type: 'select', required: true, options: [{ label: '设计', value: 'design' }, { label: '研发', value: 'engineering' }] },
  { name: 'notify', label: '接收更新通知', type: 'checkbox' },
]
const values = ref<FormValues>({ email: '', team: '', notify: false })
const submitted = ref('')
const open = ref(false)
const variant = ref<'dialog' | 'drawer'>('dialog')
const saved = ref(false)
const save = async () => {
  saved.value = false
  await new Promise(resolve => setTimeout(resolve, 700))
  saved.value = true
}
const items = [{ id: 'overview', label: '概览' }, { id: 'tasks', label: '任务' }]
const sampleImage = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160"><rect width="320" height="160" fill="#e5f1ea"/><circle cx="230" cy="70" r="27" fill="#f4c86d"/><path d="M0 160 90 55l70 75 45-40 115 70" fill="#437d68"/></svg>')
</script>

<template>
  <div class="kfl-doc-demo">
    <Table v-if="demo === 'table'" :rows="rows" :columns="columns" :row-key="row => row.id" caption="任务列表">
      <template #cell="{ row, column }"><strong v-if="column.key === 'status'">{{ row.status }}</strong><span v-else>{{ row.name }}</span></template>
    </Table>
    <template v-else-if="demo === 'form'">
      <Form :fields="fields" :values="values" :on-values-change="next => values = next"
        :on-submit="next => submitted = String(next.email)" />
      <output v-if="submitted">已提交 {{ submitted }}</output>
    </template>
    <template v-else-if="demo === 'overlay'">
      <button type="button" @click="variant = 'dialog'; open = true">打开弹窗</button>
      <button type="button" @click="variant = 'drawer'; open = true">打开抽屉</button>
      <Overlay :open="open" :variant="variant" title="任务详情" :on-open-change="next => open = next" close-on-backdrop>
        <p>设计评审等待确认。</p>
        <template #footer><button type="button" @click="open = false">完成</button></template>
      </Overlay>
    </template>
    <Image v-else-if="demo === 'image'" :src="sampleImage" alt="青山与日出" :width="320" :height="160" />
    <template v-else-if="demo === 'async-button'">
      <AsyncButton :action="save" pending-text="保存中…">保存</AsyncButton>
      <output v-if="saved">已保存</output>
    </template>
    <Waterfall v-else-if="demo === 'waterfall'" :min-column-width="150" :gap="12">
      <article v-for="(height, index) in [68, 104, 80, 116, 76, 98]" :key="height" :style="{ minHeight: height + 'px' }">
        {{ ['需求梳理', '设计评审', '开发跟进', '联调测试', '发布检查', '使用反馈'][index] }}
      </article>
    </Waterfall>
    <Tabs v-else-if="demo === 'tabs'" :items="items">
      <template #panel="{ id }">
        <p v-if="id === 'overview'">本周有 2 项任务。</p>
        <Table v-else :rows="rows" :columns="columns" :row-key="row => row.id" />
      </template>
    </Tabs>
  </div>
</template>

<style scoped>
.kfl-doc-demo { padding: 1rem; border: 1px solid var(--vp-c-divider); border-radius: 8px; }
.kfl-doc-demo > :deep(table), .kfl-doc-demo :deep(.kfl-dual-table) { display: table; margin: 0; }
.kfl-doc-demo > button, .kfl-doc-demo :deep(footer button) {
  padding: .45rem .7rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: .35rem;
  background: var(--vp-c-bg-soft);
}
.kfl-doc-demo > button + button, .kfl-doc-demo output { margin-inline-start: .6rem; }
.kfl-doc-demo article { padding: .65rem; border-radius: .35rem; background: var(--vp-c-bg-soft); }
</style>

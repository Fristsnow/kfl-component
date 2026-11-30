<script setup lang="ts">
import { computed, ref } from 'vue'
import { Schema } from '@kfl-ui/components/dual/vue'
import type { FormValues, SchemaActions } from '@kfl-ui/components/dual/vue'
import { componentConfig as config } from '../../json'
import { createMockTasks, loadMockCards } from './mock'
import type { WaterfallRequest } from '@kfl-ui/components/dual/vue'
import '../../../../src/styles.css'

const tasks = ref(createMockTasks())
const values = ref<FormValues>({ title: '', owner: '', done: false })
const editingId = ref<number>()
const drawerOpen = ref(false)
const confirmOpen = ref(false)
const status = ref('')
const controlStatus = ref('尚未操作')
const notesOpen = ref(false)
const selectedCount = ref(0)

const data = computed(() => ({
  tasks: tasks.value,
  controlStatus: controlStatus.value,
  notesOpen: notesOpen.value,
  selection: '已选择 ' + selectedCount.value + ' 行',
  values: values.value,
  drawerOpen: drawerOpen.value,
  drawerTitle: editingId.value === undefined ? '新增任务' : '编辑任务',
  confirmOpen: confirmOpen.value,
  status: status.value,
  allDone: tasks.value.every(task => task.done),
  summary: tasks.value.filter(task => task.done).length + ' 项已完成，共 ' + tasks.value.length + ' 项任务',
}))

const actions: SchemaActions = {
  recordControl({ node, value }) {
    const display = Array.isArray(value) ? value.map(item => item instanceof File ? item.name : item).join('、') : String(value)
    controlStatus.value = node.type + ' · ' + display
  },
  toggleNotes() { notesOpen.value = !notesOpen.value },
  setSelection({ value }) { selectedCount.value = Array.isArray(value) ? value.length : 0 },
  loadCards({ value }) { return loadMockCards(value as WaterfallRequest) },
  addTask() {
    editingId.value = undefined
    values.value = { title: '', owner: '', done: false }
    drawerOpen.value = true
  },
  editTask({ row }) {
    if (!row) return
    editingId.value = Number(row.id)
    values.value = { title: String(row.title), owner: String(row.owner), done: row.done === true }
    drawerOpen.value = true
  },
  completeTask({ row }) {
    const task = tasks.value.find(item => item.id === row?.id)
    if (task) {
      task.done = true
      status.value = '已完成：' + task.title
    }
  },
  setValues({ value }) { values.value = value as FormValues },
  setDrawerOpen({ value }) { drawerOpen.value = value === true },
  setConfirmOpen({ value }) { confirmOpen.value = value === true },
  confirmAll() { confirmOpen.value = true },
  saveTask({ value }) {
    const form = value as FormValues
    const title = String(form.title).trim()
    const owner = String(form.owner).trim()
    if (!title || !owner) return
    const task = tasks.value.find(item => item.id === editingId.value)
    if (task) Object.assign(task, { title, owner, done: form.done === true })
    else tasks.value.push({ id: tasks.value.length + 1, title, owner, done: form.done === true })
    drawerOpen.value = false
    status.value = '已保存任务：' + title
  },
  async markAllDone() {
    await new Promise(resolve => setTimeout(resolve, 650))
    tasks.value = tasks.value.map(task => ({ ...task, done: true }))
    confirmOpen.value = false
    status.value = '所有任务已完成'
  },
}
</script>

<template>
  <main class="component-play">
    <h1>组件测试</h1>
    <Schema :config="config" :data="data" :actions="actions">
      <template #taskCell="{ row, column }">
        {{ column.key === 'done' ? (row.done ? '已完成' : '待处理') : row[column.key] }}
      </template>
      <template #mockCard="{ item }">
        <article class="gallery-note" :style="{ minHeight: item.height + 'px' }">
          <h2>{{ item.title }}</h2>
          <p>{{ item.description }}</p>
        </article>
      </template>
      <template #catalogDetail>
        <strong>这是通过具名插槽渲染的面板内容。</strong>
      </template>
      <template #galleryNote>
        <article class="gallery-note">
          <h2>自定义插槽</h2>
          <p>卡片位置由 JSON 指定，内容由页面提供。</p>
        </article>
      </template>
    </Schema>
  </main>
</template>

<style scoped>
.component-play { max-width: 56rem; margin: 2rem auto; padding-inline: 1rem; }
.component-play h1 { margin: 0 0 1.25rem; font-size: clamp(1.5rem, 4vw, 2.25rem); }
.component-play :deep(.workspace-table) { --kfl-theme-primary: #365b94; }
.component-play :deep(.workspace-table [data-kfl-part="table-header"] th) {
  background: #e7eef9;
  color: #18365b;
}
.gallery-note { border: 1px solid #81948b; border-radius: .5rem; padding: .85rem; }
.gallery-note h2 { margin: 0 0 .25rem; font-size: 1rem; }
.gallery-note p { margin: 0; }
</style>

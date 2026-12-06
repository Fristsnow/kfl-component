<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Schema, type SchemaActions, type SchemaNode } from '../../../packages/components/dual/vue'
import { routeMenu } from '../router'
import '../../../src/styles.css'

const route = useRoute()
const router = useRouter()
const menu = computed<SchemaNode>(() => ({
  type: 'menu',
  label: '测试项目导航',
  layout: 'horizontal',
  items: routeMenu,
  selected: route.path,
  changeAction: 'navigate',
}))
const actions: SchemaActions = {
  navigate: ({ value }) => {
    if (typeof value === 'string') return router.push(value)
  },
}
</script>

<template>
  <header class="play-nav">
    <Schema :config="menu" :actions="actions" />
  </header>
  <RouterView />
</template>

<style scoped>
.play-nav {
  padding: 1rem max(1rem, calc((100vw - 56rem) / 2));
  border-block-end: 1px solid #81948b;
}
</style>

<template>
  <nav class="play-nav" aria-label="测试项目导航">
    <RouterLink to="/components">组件测试</RouterLink>
    <RouterLink to="/tools">工具</RouterLink>
  </nav>
  <RouterView />
</template>

<style scoped>
.play-nav {
  display: flex;
  gap: 1.25rem;
  padding: 1rem max(1rem, calc((100vw - 56rem) / 2));
  border-block-end: 1px solid #81948b;
}
.play-nav a { color: inherit; text-underline-offset: .25em; }
.play-nav .router-link-active { font-weight: 700; }
</style>

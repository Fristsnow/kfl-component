import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, Outlet, RouterProvider } from 'react-router-dom'
import { createSSRApp, h } from 'vue'
import { createMemoryHistory, createRouter, RouterView } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { createVueRoutes } from '@kfl-ui/utils/autoRouter'
import { createReactRoutes } from '@kfl-ui/utils/react-router'
import { createRouteMenu, resolveRoutes } from '@kfl-ui/utils/router'

const config = {
  routes: [
    {
      path: '/workspace',
      component: { vue: '/src/views/Layout.vue', react: '/src/views/Layout.tsx' },
      redirect: '/workspace/reports',
      children: [{ path: 'reports', from: '/reports', meta: { title: 'Reports', requiresAuth: true } }],
    },
    { path: '/portal', redirect: '/workspace' },
    { path: '/hidden', enabled: false },
  ],
}
const vuePage = text => async () => ({ default: { render: () => h('p', text) } })
const reactPage = text => async () => ({ default: () => createElement('p', null, text) })
const vueComponents = {
  '/src/views/Layout.vue': async () => ({
    default: { render: () => h('main', [h(RouterView)]) },
  }),
  '/src/views/reports/index.vue': vuePage('Vue reports'),
  '/src/views/news/index.vue': vuePage('Vue news'),
  '/src/views/hidden/index.vue': vuePage('Hidden'),
}
const reactComponents = {
  '/src/views/Layout.tsx': async () => ({
    default: () => createElement('main', null, createElement(Outlet)),
  }),
  '/src/views/reports/index.tsx': reactPage('React reports'),
  '/src/views/news/index.jsx': reactPage('React news'),
  '/src/views/hidden/index.tsx': reactPage('Hidden'),
}

const nestedComponents = Object.fromEntries([
  ['/system/users/roles', 'Roles'],
  ['/system/users/draft', 'Draft'],
  ['/system', 'System home'],
].flatMap(([path, label]) => [
  [`/src/views${path}/index.vue`, vuePage(label)],
  [`/src/views${path}/index.tsx`, reactPage(label)],
]))
const nestedConfig = {
  routes: [
    { path: '/system', name: 'system', meta: { title: 'System' } },
    { path: '/system/users', meta: { title: 'Users' } },
    { path: '/system/users/roles', meta: { title: 'Roles' } },
    { path: '/system/users/draft', enabled: false },
  ],
}

test('Vue applies the JSON and renders the moved page inside its layout', async () => {
  const router = createRouter({
    history: createMemoryHistory('/app'),
    routes: createVueRoutes({ config, components: vueComponents }),
  })
  await router.push('/portal')
  assert.equal(router.currentRoute.value.fullPath, '/workspace/reports')
  assert.deepEqual(router.currentRoute.value.meta, { title: 'Reports', requiresAuth: true })
  assert.equal(router.resolve('/workspace/reports').href, '/app/workspace/reports')
  const render = () => renderToString(createSSRApp({ render: () => h(RouterView) }).use(router))
  assert.match(await render(), /<main><p>Vue reports<\/p><\/main>/)

  await router.push('/news')
  assert.match(await render(), /Vue news/)
  assert.deepEqual(router.getRoutes().map(route => route.path).sort(), [
    '/news', '/portal', '/workspace', '/workspace/reports',
  ])
})

test('React applies the same JSON, redirects under a basename and renders lazy pages', async () => {
  const routes = createReactRoutes({ config, components: reactComponents })
  const router = createMemoryRouter(routes, { basename: '/app', initialEntries: ['/app/news'] })
  try {
    await router.navigate('/portal')
    assert.equal(router.state.errors, null)
    assert.equal(router.state.location.pathname, '/app/workspace/reports')
    assert.deepEqual(router.state.matches.at(-1).route.handle.meta, { title: 'Reports', requiresAuth: true })
    assert.match(renderToStaticMarkup(createElement(RouterProvider, { router })), /<main><p>React reports<\/p><\/main>/)

    await router.navigate('/news')
    assert.match(renderToStaticMarkup(createElement(RouterProvider, { router })), /React news/)
    assert.deepEqual(routes.map(route => route.path).sort(), ['/news', '/portal', '/workspace'])
  } finally {
    router.dispose()
  }
})

test('both frameworks discover index components without route configuration', () => {
  const components = {
    ...vueComponents,
    ...reactComponents,
    '/src/views/obsolete/page.js': async () => assert.fail('Loaded legacy route module'),
    '/src/views/obsolete/page.ts': async () => assert.fail('Loaded legacy route module'),
  }
  for (const framework of ['vue', 'react']) {
    const routes = resolveRoutes(framework, { components })
    assert.deepEqual(routes.map(route => route.path).sort(), ['/hidden', '/news', '/reports'])
    assert.deepEqual(routes.find(route => route.path === '/reports').meta, {})
  }
})

test('directory depth is preserved in the routes and menu for both frameworks', () => {
  for (const framework of ['vue', 'react']) {
    const automatic = resolveRoutes(framework, { components: nestedComponents })
    assert.equal(automatic[0].children[1].children[0].path, 'roles')
    const routes = resolveRoutes(framework, { config: nestedConfig, components: nestedComponents })
    const [system] = routes
    assert.equal(system.path, '/system')
    assert.equal(system.children[0].path, '')
    assert.equal(system.children[0].name, 'system')
    assert.equal(system.children[1].path, 'users')
    assert.equal(system.children[1].component, undefined)
    assert.equal(system.children[1].children[0].path, 'roles')
    assert.deepEqual(createRouteMenu(routes), [
      {
        id: 'group:/system', label: 'System', children: [
          { id: '/system', label: '概览' },
          {
            id: 'group:/system/users', label: 'Users', children: [
              { id: '/system/users/roles', label: 'Roles' },
            ],
          },
        ],
      },
    ])
  }
})

test('Vue renders a deeply discovered page independently of the parent index page', async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: createVueRoutes({ config: nestedConfig, components: nestedComponents }),
  })
  const render = () => renderToString(createSSRApp({ render: () => h(RouterView) }).use(router))
  await router.push('/system/users/roles')
  assert.equal(router.currentRoute.value.matched.length, 3)
  assert.match(await render(), /^<p>Roles<\/p>$/)
  await router.push({ name: 'system' })
  assert.equal(router.currentRoute.value.path, '/system')
  assert.match(await render(), /^<p>System home<\/p>$/)
})

test('React renders a deeply discovered page independently of the parent index page', async () => {
  const options = { config: nestedConfig, components: nestedComponents }
  const router = createMemoryRouter(createReactRoutes(options), { initialEntries: ['/system'] })
  try {
    await router.navigate('/system/users/roles')
    assert.equal(router.state.errors, null)
    assert.equal(router.state.matches.length, 3)
    assert.equal(renderToStaticMarkup(createElement(RouterProvider, { router })), '<p>Roles</p>')
    await router.navigate('/system')
    assert.equal(renderToStaticMarkup(createElement(RouterProvider, { router })), '<p>System home</p>')
  } finally {
    router.dispose()
  }
})

test('moving a directory page in JSON moves its automatically discovered descendants', () => {
  const routes = resolveRoutes('vue', {
    components: nestedComponents,
    config: { routes: [
      { path: '/settings', from: '/system' },
      { path: '/system', component: null, redirect: '/settings' },
    ] },
  })
  const [settings, previous] = routes
  assert.equal(settings.children[1].path, 'users')
  assert.equal(settings.children[1].children[0].component, '/src/views/system/users/roles/index.vue')
  assert.equal(previous.children.length, 0)
  assert.equal(createRouteMenu(routes)[0].children[1].children[0].id, '/settings/users/roles')
})

test('the playground JSON retains its routing and metadata with only page components', async () => {
  const playgroundConfig = JSON.parse(readFileSync(new URL('../../../play/src/routes.json', import.meta.url), 'utf8'))
  const components = {
    '/src/views/index.vue': vuePage('Home'),
    '/src/views/components/index.vue': vuePage('Components'),
    '/src/views/tools/index.vue': vuePage('Tools'),
    '/src/views/tools/reports/summary/index.vue': vuePage('Summary'),
    '/src/views/hhh/index.vue': vuePage('Other tools'),
  }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: createVueRoutes({ config: playgroundConfig, components }),
  })

  await router.push('/')
  assert.equal(router.currentRoute.value.path, '/components')
  assert.deepEqual(router.currentRoute.value.matched.map(record => record.meta.title), ['首页', '组件测试'])
  assert.deepEqual(router.resolve('/tools/reports/summary').matched.map(record => record.path), [
    '/', '/tools', '/tools/reports', '/tools/reports/summary',
  ])
  assert.equal(router.resolve('/hhh').meta.title, '工具')
  const menu = createRouteMenu(resolveRoutes('vue', { config: playgroundConfig, components }))
  assert.deepEqual(menu.map(item => item.id), ['/components', 'group:/tools'])
  assert.equal(menu[1].children[1].children[0].id, '/tools/reports/summary')
  assert.equal(menu[1].children[1].children[0].label, '汇总')
})

test('a missing explicit component is reported during route creation', () => {
  assert.throws(() => createReactRoutes({
    config: { routes: [{ path: '/missing', component: '/src/views/Missing.tsx' }] },
    components: reactComponents,
  }), /\/missing.*\/src\/views\/Missing\.tsx/)
})

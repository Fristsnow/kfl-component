import {
  createRouter,
  createWebHistory,
  RouterView,
  type RouteRecordRaw,
  type RouteRecordSingleView,
  type Router,
} from 'vue-router'
import { resolveRoutes, type ResolvedRoute, type RouteOptions } from './router'

export type { RouteConfig, RouterConfig, RouteOptions } from './router'

export function createVueRoutes(options: RouteOptions): RouteRecordRaw[] {
  function toVueRoute(route: ResolvedRoute): RouteRecordRaw {
    const { path, name, meta, component, redirect } = route
    const children = route.children.map(toVueRoute)
    if (!component && redirect && children.length === 0) return { path, name, meta, redirect }

    return {
      path,
      name,
      meta,
      redirect,
      children,
      component: component
        ? options.components[component] as RouteRecordSingleView['component']
        : children.length ? RouterView : undefined,
    }
  }

  return resolveRoutes('vue', options).map(toVueRoute)
}

export function createVueRouter({ base = '/', ...options }: RouteOptions & { base?: string }): Router {
  return createRouter({
    history: createWebHistory(base),
    routes: createVueRoutes(options),
    scrollBehavior: () => ({ top: 0 }),
  })
}

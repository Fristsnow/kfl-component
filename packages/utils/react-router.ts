import type { ComponentType } from 'react'
import { createBrowserRouter, redirect, type RouteObject } from 'react-router-dom'
import { resolveRoutes, type ResolvedRoute, type RouteOptions } from './router'

export type { RouteConfig, RouterConfig, RouteOptions } from './router'

export function createReactRoutes(options: RouteOptions): RouteObject[] {
  function toReactRoute(route: ResolvedRoute): RouteObject {
    const { path, name, meta, component, redirect: target } = route
    const children = route.children.map(toReactRoute)
    const record = { handle: { name, meta } }
    const loader = target ? () => redirect(target) : undefined
    if (loader && !component && children.length === 0) {
      return path === '' ? { ...record, index: true, loader } : { ...record, path, loader }
    }

    const lazy = component ? async () => {
      const module = await options.components[component]() as { default?: ComponentType } | undefined
      if (!module?.default) throw new Error(`React route component "${component}" needs a default export`)
      return { Component: module.default }
    } : undefined

    if (path === '' && children.length === 0 && !loader) return { ...record, index: true, lazy }
    if (loader) children.push({ index: true, loader })
    return { ...record, path, lazy, children: children.length ? children : undefined }
  }

  return resolveRoutes('react', options).map(toReactRoute)
}

export function createReactRouter(
  { base = '/', ...options }: RouteOptions & { base?: string },
): ReturnType<typeof createBrowserRouter> {
  return createBrowserRouter(createReactRoutes(options), { basename: base })
}

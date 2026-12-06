export type RouteFramework = 'vue' | 'react'
export type RouteMeta = Record<string, unknown>
export type RouteComponents = Record<string, () => Promise<unknown>>

export interface RouteConfig {
  path: string
  name?: string
  component?: string | Partial<Record<RouteFramework, string>> | null
  meta?: RouteMeta
  redirect?: string | null
  children?: RouteConfig[]
  from?: string
  enabled?: boolean
}

export interface RouterConfig {
  routes: RouteConfig[]
}

export interface RouteOptions {
  config?: RouterConfig
  components: RouteComponents
  viewsDir?: string
  discoverIndex?: boolean
}

export interface ResolvedRoute {
  path: string
  name: string
  component?: string
  meta: RouteMeta
  redirect?: string
  children: ResolvedRoute[]
}

export interface RouteMenuItem {
  id: string
  label: string
  children?: RouteMenuItem[]
}

const indexFiles = {
  vue: ['index.vue'],
  react: ['index.tsx', 'index.jsx', 'index.ts', 'index.js'],
}

function joinRoutePath(parent: string, path: string): string {
  const fullPath = path.startsWith('/') ? path : `${parent}/${path}`
  return fullPath.replace(/\/+/g, '/').replace(/\/$/, '') || '/'
}

function getRouteName(path: string): string {
  return path.split('/').filter(Boolean).join('-') || 'index'
}

function discoverComponents(framework: RouteFramework, options: RouteOptions): Map<string, string> {
  const discovered = new Map<string, string>()
  if (options.discoverIndex === false) return discovered

  const viewsDir = (options.viewsDir ?? '/src/views').replace(/\/+$/, '')
  const candidates = indexFiles[framework]
  for (const file of Object.keys(options.components)) {
    if (!file.startsWith(`${viewsDir}/`)) continue
    const slash = file.lastIndexOf('/')
    const priority = candidates.indexOf(file.slice(slash + 1))
    if (priority === -1) continue

    const path = file.slice(viewsDir.length, slash) || '/'
    const existing = discovered.get(path)
    if (!existing || priority < candidates.indexOf(existing.slice(slash + 1))) {
      discovered.set(path, file)
    }
  }
  return discovered
}

export function resolveRoutes(framework: RouteFramework, options: RouteOptions): ResolvedRoute[] {
  const discovered = discoverComponents(framework, options)
  const claimed = new Set<string>()
  const byPath = new Map<string, ResolvedRoute>()
  const layouts = new Set<ResolvedRoute>()
  const moved = new Map<string, string>()
  const topLevelOverrides = new Map<ResolvedRoute, string>()

  function configure(entries: RouteConfig[], parent?: string, sourceParent = parent): ResolvedRoute[] {
    const result: ResolvedRoute[] = []
    const paths = new Set<string>()
    for (const entry of entries) {
      const { path, from } = entry
      if (typeof path !== 'string' || path.startsWith('/') !== (parent === undefined)) {
        throw new Error(`Route path "${path}" must be ${parent === undefined ? 'absolute' : 'relative'}`)
      }
      const fullPath = joinRoutePath(parent ?? '', path)
      if (paths.has(fullPath)) throw new Error(`Duplicate configured route path "${fullPath}"`)
      paths.add(fullPath)

      const sourcePath = from ?? (path === '' ? undefined : joinRoutePath(sourceParent ?? '', path))
      const source = sourcePath === undefined ? undefined : discovered.get(sourcePath)
      if (from !== undefined && source === undefined) throw new Error(`No discovered route matches "${from}"`)
      if (sourcePath !== undefined && source !== undefined) claimed.add(sourcePath)
      if (path !== '') claimed.add(fullPath)
      if (entry.enabled === false) continue
      if (from && from !== fullPath && path !== '') moved.set(from, fullPath)

      const reference = entry.component
      const component = reference === undefined
        ? source ?? (path === '' ? undefined : discovered.get(fullPath))
        : typeof reference === 'string' ? reference : reference?.[framework]
      if (reference != null && (!component || !Object.prototype.hasOwnProperty.call(options.components, component))) {
        throw new Error(`Route "${fullPath}" has no registered ${framework} component for "${component ?? ''}"`)
      }

      const children = configure(entry.children ?? [], fullPath, source ? sourcePath : fullPath)
      const redirect = entry.redirect ?? undefined
      if (redirect && children.some(child => child.path === '')) {
        throw new Error(`Route "${fullPath}" has both a redirect and an index child`)
      }

      const route: ResolvedRoute = {
        path,
        name: entry.name ?? (path === '' ? `${fullPath}:index` : getRouteName(fullPath)),
        component,
        meta: { ...entry.meta },
        redirect,
        children,
      }
      if (entry.children) layouts.add(route)
      if (path !== '') byPath.set(fullPath, route)
      if (parent === undefined && fullPath.lastIndexOf('/') > 0 &&
          reference === undefined && from === undefined && entry.children === undefined && redirect === undefined) {
        topLevelOverrides.set(route, fullPath)
      }
      result.push(route)
    }
    return result
  }

  const configured = configure(options.config?.routes ?? [])
  const remaining = new Map<string, string>()
  for (const [path, component] of discovered) {
    if (claimed.has(path)) continue

    let target = path
    for (let slash = path.lastIndexOf('/'); slash > 0; slash = path.lastIndexOf('/', slash - 1)) {
      const replacement = moved.get(path.slice(0, slash))
      if (replacement) {
        target = joinRoutePath(replacement, path.slice(slash + 1))
        break
      }
    }
    if (!claimed.has(target) && (!remaining.has(target) || target === path)) remaining.set(target, component)
  }

  const directories = new Set<string>()
  for (const path of [...discovered.keys(), ...remaining.keys()]) {
    for (let directory = path; directory; directory = directory.slice(0, directory.lastIndexOf('/'))) {
      directories.add(directory)
    }
  }
  const routes = configured.filter(route => !directories.has(topLevelOverrides.get(route) ?? ''))
  const configuredRoot = byPath.get('/')
  const rootLayout = configuredRoot && layouts.has(configuredRoot) ? configuredRoot : undefined

  function addDirectory(path: string): ResolvedRoute {
    const existing = byPath.get(path)
    if (existing) return existing

    const slash = path.lastIndexOf('/')
    const parent = slash > 0 ? addDirectory(path.slice(0, slash)) : path === '/' ? undefined : rootLayout
    const route: ResolvedRoute = {
      path: parent ? path.slice(slash + 1) : path,
      name: getRouteName(path),
      component: remaining.get(path),
      meta: {},
      children: [],
    }
    byPath.set(path, route)
    const siblings = parent?.children ?? routes
    siblings.push(route)
    return route
  }

  for (const [route, path] of topLevelOverrides) {
    if (!directories.has(path)) continue
    const slash = path.lastIndexOf('/')
    const parent = addDirectory(path.slice(0, slash))
    route.path = path.slice(slash + 1)
    parent.children.push(route)
  }
  for (const path of remaining.keys()) addDirectory(path)

  for (const route of byPath.values()) {
    if (!route.component || !route.children.length || layouts.has(route)) continue

    // A discovered index page stays navigable without acting as a layout for its siblings.
    if (!route.redirect) {
      route.children.unshift({
        path: '',
        name: route.name,
        component: route.component,
        meta: route.meta,
        children: [],
      })
      route.name += ':group'
    }
    route.component = undefined
  }

  return routes
}

export function createRouteMenu(routes: readonly ResolvedRoute[]): RouteMenuItem[] {
  function items(branch: readonly ResolvedRoute[], parent = '', parentTitle?: string): RouteMenuItem[] {
    const result: RouteMenuItem[] = []
    for (const route of branch) {
      const path = joinRoutePath(parent, route.path)
      if (route.meta.hideInMenu === true || /(?:^|\/)(?:[:*])/.test(path)) continue

      const title = typeof route.meta.title === 'string' ? route.meta.title : undefined
      const pathLabel = path.split('/').pop() || '首页'
      const children = items(route.children, path, title)
      if (children.length) {
        if (path === '/' && route.redirect) {
          result.push(...children)
          continue
        }
        if (route.component && !route.redirect && !route.children.some(child => child.path === '')) {
          children.unshift({ id: path, label: '概览' })
        }
        result.push({ id: `group:${path}`, label: title ?? pathLabel, children })
      } else if (route.component && !route.redirect) {
        const label = route.path === '' && title === parentTitle ? '概览' : title
        result.push({ id: path, label: label ?? pathLabel })
      }
    }
    return result
  }
  return items(routes)
}

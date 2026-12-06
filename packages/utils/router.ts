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

      result.push({
        path,
        name: entry.name ?? (path === '' ? `${fullPath}:index` : getRouteName(fullPath)),
        component,
        meta: { ...entry.meta },
        redirect,
        children,
      })
    }
    return result
  }

  const routes = configure(options.config?.routes ?? [])
  for (const [path, component] of discovered) {
    if (!claimed.has(path)) routes.push({ path, name: getRouteName(path), component, meta: {}, children: [] })
  }
  return routes
}

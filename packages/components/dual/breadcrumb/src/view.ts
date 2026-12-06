import { nativeHelpers, safeHref } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { BreadcrumbConfig } from './types'

export function renderBreadcrumb<N>(node: BreadcrumbConfig, runtime: NativeRuntime<N>): N {
  const { el, text } = nativeHelpers(runtime)
  return el('nav', { 'aria-label': node.label ?? '面包屑' }, el('ol', { class: 'kfl-ui-breadcrumb' },
          ...node.items.map((item, index) => {
            const current = index === node.items.length - 1
            return el('li', { key: index },
              index ? text('span', node.separator ?? '/', { 'aria-hidden': 'true' }) : undefined,
              current || !item.href ? text('span', item.label, { 'aria-current': current ? 'page' : undefined })
                : text('a', item.label, { href: safeHref(item.href) }))
          })))
}

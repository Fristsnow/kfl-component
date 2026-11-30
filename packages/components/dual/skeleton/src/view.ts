import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SkeletonConfig } from './types'

export function renderSkeleton<N>(node: SkeletonConfig, runtime: NativeRuntime<N>): N {
  const { el } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-skeleton', role: 'status', 'aria-label': node.label ?? '内容加载中', 'aria-busy': true },
          node.avatar ? el('span', { class: 'kfl-ui-skeleton-avatar' }) : undefined,
          el('div', { class: 'kfl-ui-skeleton-lines', 'aria-hidden': 'true' },
            ...Array.from({ length: Math.floor(bounded(node.lines, 3, 1, 12)) }, (_, index) =>
              el('span', { key: index, style: { inlineSize: [100, 76, 90][index % 3] + '%' } }))))
}

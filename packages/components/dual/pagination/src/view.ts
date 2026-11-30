import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { PaginationConfig } from './types'

export function renderPagination<N>(node: PaginationConfig, runtime: NativeRuntime<N>): N {
  const { read, change, el, text } = nativeHelpers(runtime)
  const total = bounded(node.total, 0, 0, Number.MAX_SAFE_INTEGER)
  const size = Math.floor(bounded(node.pageSize, 10, 1, Number.MAX_SAFE_INTEGER))
  const pages = Math.max(1, Math.ceil(total / size))
  const page = Math.floor(bounded(node.page ?? (read() as number | undefined) ?? node.defaultPage, 1, 1, pages))
  const move = (next: number) => change(node.changeAction, next, node.page !== undefined)
  return el('nav', { class: 'kfl-ui-pagination', 'aria-label': '分页' },
    text('button', '上一页', { type: 'button', disabled: page === 1, onClick: () => move(page - 1) }),
    text('span', page + ' / ' + pages, { 'aria-live': 'polite' }),
    text('button', '下一页', { type: 'button', disabled: page === pages, onClick: () => move(page + 1) }))
}

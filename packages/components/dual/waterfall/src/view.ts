import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { WaterfallProps } from './types'

export function createWaterfallView<N, Item>({ state, ref, onDispose, el }: View<N>) {
  const [items, setItems] = state<readonly Item[]>([])
  const [pending, setPending] = state(false)
  const [more, setMore] = state(true)
  const [failed, setFailed] = state(false)
  const page = ref(1)
  const request = ref<AbortController | null>(null)
  onDispose(() => {
    request.current?.abort()
    request.current = null
  })
  return (props: WaterfallProps<N, Item>) => {
    const { children, minColumnWidth = 220, gap = 16, loadPage, renderItem } = props
    const cards = el('div', {
      'data-kfl-component': 'waterfall', class: joinClassNames('kfl-dual-waterfall', loadPage ? undefined : props.className),
      style: { columnWidth: Math.max(1, minColumnWidth) + 'px', columnGap: Math.max(0, gap) + 'px', '--kfl-dual-gap': Math.max(0, gap) + 'px' },
    }, children, items().map((item, index) => el('div', { key: index }, renderItem?.(item) ?? String(item))))
    if (!loadPage) return cards

    const loadMore = async () => {
      if (request.current || !more()) return
      const controller = new AbortController()
      request.current = controller
      setPending(true)
      setFailed(false)
      try {
        const size = props.pageSize ?? 12
        const result = await loadPage({ page: page.current, pageSize: Number.isFinite(size) ? Math.max(1, Math.floor(size)) : 12, signal: controller.signal })
        if (controller.signal.aborted) return
        setItems([...items(), ...result.items])
        page.current += 1
        setMore(result.hasMore)
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      } finally {
        if (request.current === controller) {
          request.current = null
          setPending(false)
        }
      }
    }
    return el('div', { 'data-kfl-component': 'waterfall', class: joinClassNames('kfl-dual-waterfall-paged', props.className) }, cards,
      el('div', { class: 'kfl-dual-waterfall-controls' },
        more()
          ? el('button', { type: 'button', class: 'kfl-dual-button', disabled: pending(), 'aria-busy': pending(), onClick: loadMore },
            pending() ? props.pendingText ?? '加载中…' : props.loadText ?? '加载更多')
          : el('span', { role: 'status' }, props.endText ?? '已加载全部'),
        failed() && el('span', { role: 'alert', class: 'kfl-dual-error' }, props.errorText ?? '加载失败，请重试')))
  }
}

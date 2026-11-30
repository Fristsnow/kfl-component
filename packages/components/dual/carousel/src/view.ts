import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CarouselConfig } from './types'

export function renderCarousel<N>(node: CarouselConfig, runtime: NativeRuntime<N>): N {
  const { read, change, el, content, text, button } = nativeHelpers(runtime)
  const count = node.items.length
  const chosen = Number(node.index ?? read() ?? node.defaultIndex ?? 0)
  const index = Number.isFinite(chosen) ? Math.min(Math.max(0, count - 1), Math.max(0, Math.floor(chosen))) : 0
  const item = node.items[index]
  const move = (next: number) => {
    if (!count) return
    const clamped = node.loop ? (next + count) % count : Math.min(count - 1, Math.max(0, next))
    change(node.changeAction, clamped, node.index !== undefined)
  }
  return el('section', { class: 'kfl-ui-carousel', 'aria-roledescription': '轮播', 'aria-label': node.label },
    item ? el('div', { key: item.id, class: 'kfl-ui-carousel-slide', 'aria-label': item.label }, content(item.content, item.id))
      : text('p', '暂无内容'),
    count > 1 ? el('div', { class: 'kfl-ui-carousel-controls' },
      button('上一张', { disabled: !node.loop && index === 0, onClick: () => move(index - 1) }),
      text('span', (index + 1) + ' / ' + count, { 'aria-live': 'polite' }),
      button('下一张', { disabled: !node.loop && index === count - 1, onClick: () => move(index + 1) })) : undefined)
}

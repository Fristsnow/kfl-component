import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { TimelineConfig } from './types'

export function renderTimeline<N>(node: TimelineConfig, runtime: NativeRuntime<N>): N {
  const { el, tone, text, content } = nativeHelpers(runtime)
  const items = node.reverse ? [...node.items].reverse() : node.items
  return el('ol', { class: 'kfl-ui-timeline' }, ...items.map((item, index) =>
    el('li', { key: index, class: tone(item.tone ?? 'info') }, text('strong', item.title),
      item.time ? text('span', item.time, { class: 'kfl-ui-timestamp' }) : undefined, content(item.content, String(index)))))
}

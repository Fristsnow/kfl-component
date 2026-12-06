import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CollapseConfig } from './types'

export function renderCollapse<N>(node: CollapseConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, id, change, content } = nativeHelpers(runtime)
  const open = (read() as readonly string[] | undefined) ?? node.defaultOpen ?? []
  return el('div', { class: 'kfl-ui-collapse' }, ...node.items.map(item => {
    const expanded = open.includes(item.id)
    return el('section', { key: item.id },
      text('button', item.label, {
        type: 'button', disabled: item.disabled, 'aria-expanded': expanded, 'aria-controls': id + '-' + item.id,
        onClick: () => change(node.changeAction, expanded ? open.filter(value => value !== item.id) :
          node.accordion ? [item.id] : [...open, item.id]),
      }),
      el('div', { id: id + '-' + item.id, hidden: !expanded, class: 'kfl-ui-collapse-panel' }, content(item.content, item.id)))
  }))
}

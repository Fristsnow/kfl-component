import { nativeHelpers } from './native'
import type { NativeRuntime, TreeItem } from './native'
import type { TreeConfig } from '../tree/src/types'

export function renderTreeNavigation<N>(node: TreeConfig, runtime: NativeRuntime<N>): N {
  const { read, change, el, text, button } = nativeHelpers(runtime)
  const selected = node.selected ?? read() ?? node.defaultSelected
  const expanded = node.defaultExpanded ?? []
  const { changeAction, selected: controlledSelection } = node
  function items(nodes: readonly TreeItem[], disabled = false): N[] {
    return nodes.map(item => {
      const inaccessible = disabled || !!item.disabled
      const select = () => change(changeAction, item.id, controlledSelection !== undefined)
      const branch = item.children?.length
      return el('li', { key: item.id },
        branch && item.children ? el('details', { open: expanded.includes(item.id) || undefined },
          text('summary', item.label),
          el('ul', {}, ...items(item.children, inaccessible)))
          : button(item.label, { disabled: inaccessible, 'aria-pressed': selected === item.id, onClick: select }))
    })
  }
  return el('nav', { class: 'kfl-ui-tree', 'aria-label': node.label },
    el('ul', { 'data-tree': 'true' }, ...items(node.items)))
}

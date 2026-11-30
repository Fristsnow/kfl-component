import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime, TreeItem } from '../../shared/native'
import type { TreeSelectConfig } from './types'

export function renderTreeSelect<N>(node: TreeSelectConfig, runtime: NativeRuntime<N>): N {
  const { read, option, el, text, change } = nativeHelpers(runtime)
  const value = node.value ?? read() ?? node.defaultValue ?? ''
  function flatten(items: readonly TreeItem[], prefix = '', disabled = false): N[] {
    return items.flatMap(item => {
      const label = prefix ? prefix + ' / ' + item.label : item.label
      const inaccessible = disabled || !!item.disabled
      return [option(item.id, label, inaccessible), ...flatten(item.children ?? [], label, inaccessible)]
    })
  }
  return el('label', { class: 'kfl-ui-field' }, text('span', node.label),
    el('select', { value, onChange: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLSelectElement).value, node.value !== undefined) },
      option('', '请选择'), ...flatten(node.items)))
}

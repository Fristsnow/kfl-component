import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CascaderConfig } from './types'

export function renderCascader<N>(node: CascaderConfig, runtime: NativeRuntime<N>): N {
  const { read, el, change, option, text } = nativeHelpers(runtime)
  const chosen = node.value ?? (read() as readonly string[] | undefined) ?? node.defaultValue ?? []
  const levels: N[] = []
  let options = node.items
  for (let level = 0; options.length; level++) {
    const value = chosen[level] ?? ''
    levels.push(el('select', { key: level, value, 'aria-label': node.label + ' 第 ' + (level + 1) + ' 级',
      onChange: (event: Event) => {
        const next = (event.currentTarget as HTMLSelectElement).value
        const path = chosen.slice(0, level)
        change(node.changeAction, next ? [...path, next] : path, node.value !== undefined)
      },
    }, option('', '请选择'), ...options.map(item => option(item.id, item.label, item.disabled))))
    options = options.find(item => item.id === value && !item.disabled)?.children ?? []
  }
  return el('fieldset', { class: 'kfl-ui-choice kfl-ui-cascader' }, text('legend', node.label), ...levels)
}

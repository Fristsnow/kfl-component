import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { TransferConfig } from './types'

export function renderTransfer<N>(node: TransferConfig, runtime: NativeRuntime<N>): N {
  const { read, write, invoke, el, text, button } = nativeHelpers(runtime)
  const local = (read() as { values?: readonly string[]; checked?: readonly string[] } | undefined) ?? {}
  const moved = new Set(node.value ?? local.values ?? node.defaultValue ?? [])
  const checked = new Set(local.checked ?? [])
  const selected = node.options.filter(option => !option.disabled && checked.has(option.value))
  const move = (toTarget: boolean) => {
    for (const item of selected) {
      if (toTarget) moved.add(item.value)
      else moved.delete(item.value)
    }
    const values = [...moved]
    write({ values, checked: [] })
    invoke(node.changeAction, values)
  }
  const list = (target: boolean) => el('fieldset', { class: 'kfl-ui-transfer-list' },
    text('legend', target ? '已选' : '可选'),
    ...node.options.filter(item => moved.has(item.value) === target).map(item => el('label', { key: item.value },
      el('input', { type: 'checkbox', checked: checked.has(item.value), disabled: item.disabled,
        onChange: (event: Event) => {
          if ((event.currentTarget as HTMLInputElement).checked) checked.add(item.value)
          else checked.delete(item.value)
          write({ ...local, checked: [...checked] })
        } }), text('span', item.label))))
  return el('div', { class: 'kfl-ui-transfer', role: 'group', 'aria-label': node.label },
    list(false), el('div', { class: 'kfl-ui-transfer-actions' },
      button('添加', { disabled: !selected.some(item => !moved.has(item.value)), onClick: () => move(true) }),
      button('移除', { disabled: !selected.some(item => moved.has(item.value)), onClick: () => move(false) })), list(true))
}

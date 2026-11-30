import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SwitchConfig } from './types'

export function renderSwitch<N>(node: SwitchConfig, runtime: NativeRuntime<N>): N {
  const { read, el, change, text } = nativeHelpers(runtime)
  const checked = node.checked ?? (read() as boolean | undefined) ?? node.defaultChecked ?? false
  return el('button', { type: 'button', role: 'switch', class: 'kfl-ui-switch', 'aria-checked': checked,
    disabled: node.disabled, onClick: () => change(node.changeAction, !checked, node.checked !== undefined) },
    el('span', { class: 'kfl-ui-switch-track', 'aria-hidden': 'true' }), text('span', node.label))
}

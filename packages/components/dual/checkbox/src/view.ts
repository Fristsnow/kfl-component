import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CheckboxConfig } from './types'

export function renderCheckbox<N>(node: CheckboxConfig, runtime: NativeRuntime<N>): N {
  const { read, el, change, text } = nativeHelpers(runtime)
  const checked = node.checked ?? read() ?? node.defaultChecked ?? false
  return el('label', { class: 'kfl-ui-checkbox' },
    el('input', { type: 'checkbox', checked, disabled: node.disabled,
      'aria-checked': node.indeterminate ? 'mixed' : undefined,
      ref: (input: HTMLInputElement | null) => { if (input) input.indeterminate = !!node.indeterminate },
      onChange: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).checked, node.checked !== undefined) }),
    text('span', node.label))
}

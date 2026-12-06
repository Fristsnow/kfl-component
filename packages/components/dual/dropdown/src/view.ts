import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { DropdownConfig } from './types'

export function renderDropdown<N>(node: DropdownConfig, runtime: NativeRuntime<N>): N {
  const { el, text, button, invoke } = nativeHelpers(runtime)
  return el('details', { class: 'kfl-ui-popover' }, text('summary', node.label),
          el('div', { class: 'kfl-ui-popover-content kfl-ui-dropdown' },
            ...node.items.map(item => button(item.label, { key: item.id, disabled: item.disabled,
              onClick: (event: Event) => {
                const root = (event.currentTarget as HTMLElement).closest('details')
                root?.removeAttribute('open')
                root?.querySelector('summary')?.focus()
                invoke(node.action, item.id)
              } }))))
}

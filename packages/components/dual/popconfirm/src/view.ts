import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { PopconfirmConfig } from './types'

export function renderPopconfirm<N>(node: PopconfirmConfig, runtime: NativeRuntime<N>): N {
  const { read, write, el, button, id, text, content, invoke } = nativeHelpers(runtime)
  const open = read() === true
  const dismiss = (event: Event) => {
    const panel = (event.currentTarget as HTMLElement).closest('.kfl-ui-popover-content')
    const trigger = panel?.previousElementSibling as HTMLElement | null
    write(false)
    trigger?.focus()
  }
  return el('div', { class: 'kfl-ui-popover' },
    button(node.label, { 'aria-expanded': open, 'aria-controls': id, class: 'kfl-ui-action', onClick: () => write(!open) }),
    open ? el('section', { id, class: 'kfl-ui-popover-content', 'aria-label': node.title,
      onKeyDown: (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss(event) } },
      text('strong', node.title), content(node.content), el('div', { class: 'kfl-ui-confirm-actions' },
        button(node.cancelText ?? '取消', { class: 'kfl-ui-action', onClick: dismiss }),
        button(node.confirmText ?? '确认', { class: 'kfl-ui-action', onClick: (event: Event) => { dismiss(event); invoke(node.action, true) } }))) : undefined)
}

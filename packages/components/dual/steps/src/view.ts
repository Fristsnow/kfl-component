import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { StepsConfig } from './types'

export function renderSteps<N>(node: StepsConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, change } = nativeHelpers(runtime)
  const current = bounded(node.current, Number(read() ?? 0), 0, Math.max(0, node.items.length - 1))
  return el('ol', { class: 'kfl-ui-steps' + (node.vertical ? ' kfl-ui-steps-vertical' : '') },
    ...node.items.map((item, index) => el('li', { key: index, 'aria-current': index === current ? 'step' : undefined, 'data-status': index < current ? 'done' : undefined },
      text('span', index + 1, { class: 'kfl-ui-step-number', 'aria-hidden': 'true' }),
      el('div', {}, node.action ? text('button', item.label, { type: 'button', class: 'kfl-ui-icon-button', disabled: item.disabled,
        onClick: () => change(node.action, index, node.current !== undefined) }) : text('strong', item.label),
      item.description ? text('p', item.description) : undefined))))
}

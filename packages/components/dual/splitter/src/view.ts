import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SplitterConfig } from './types'

export function renderSplitter<N>(node: SplitterConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, change, content } = nativeHelpers(runtime)
  const min = Number.isFinite(node.min) ? Math.min(100, Math.max(0, node.min!)) : 15
  const max = Number.isFinite(node.max) ? Math.min(100, Math.max(min, node.max!)) : 85
  const size = Math.min(max, Math.max(min, node.value ?? (read() as number | undefined) ?? node.defaultValue ?? 50))
  return el('div', { class: 'kfl-ui-splitter' }, el('label', {},
    text('span', node.label + ' · ' + size + '%'),
    el('input', { type: 'range', min, max, value: size,
      onInput: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).valueAsNumber, node.value !== undefined) })),
  el('div', { class: 'kfl-ui-splitter-panes' + (node.vertical ? ' kfl-ui-splitter-vertical' : ''), style: { '--kfl-split': size + 'fr', '--kfl-split-other': 100 - size + 'fr' } },
    el('div', {}, content(node.first, 'first')), el('div', {}, content(node.second, 'second'))))
}

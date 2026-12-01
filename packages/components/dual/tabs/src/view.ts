import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { TabsProps } from './types'

export function createTabsView<N>({ id, state, el }: View<N>, initial: string | undefined) {
  const prefix = id()
  const [selected, setSelected] = state(initial)
  return ({ items, activeId, onActiveChange, renderPanel, className }: TabsProps<N>) => {
    const enabled = items.filter(item => !item.disabled)
    const current = enabled.find(item => item.id === (activeId ?? selected())) ?? enabled[0]
    const select = (next: string) => {
      if (next === current?.id) return
      if (activeId === undefined) setSelected(next)
      onActiveChange?.(next)
    }
    return el('div', { 'data-kfl-component': 'tabs', class: joinClassNames('kfl-dual-tabs', className) },
      el('div', { role: 'tablist', 'data-kfl-part': 'tab-list', 'aria-label': '选项卡' }, items.map((item, index) => {
        const active = current?.id === item.id
        return el('button', {
          key: item.id, id: prefix + '-tab-' + index, type: 'button', role: 'tab', 'data-kfl-part': 'tab',
          disabled: item.disabled, tabindex: active ? 0 : -1, 'aria-selected': active,
          'aria-controls': prefix + '-panel-' + index,
          onClick: () => select(item.id),
          onKeyDown: (event: KeyboardEvent) => {
            const position = enabled.indexOf(item)
            const actions: Record<string, number> = {
              ArrowRight: (position + 1) % enabled.length,
              ArrowLeft: (position + enabled.length - 1) % enabled.length,
              Home: 0,
              End: enabled.length - 1,
            }
            const next = Object.prototype.hasOwnProperty.call(actions, event.key) ? enabled[actions[event.key]] : undefined
            if (!next) return
            event.preventDefault()
            const list = (event.currentTarget as HTMLElement).parentElement
            list?.querySelectorAll('button')[items.indexOf(next)]?.focus()
            select(next.id)
          },
        }, item.label)
      })),
      items.map((item, index) => {
        const active = item.id === current?.id
        return el('div', { key: item.id, id: prefix + '-panel-' + index, role: 'tabpanel', 'data-kfl-part': 'tab-panel',
          hidden: !active, tabindex: active ? 0 : -1, 'aria-labelledby': prefix + '-tab-' + index },
          active ? renderPanel(item.id) : null)
      }))
  }
}

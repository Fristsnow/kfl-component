import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime, TreeItem } from '../../shared/native'
import type { MenuConfig } from './types'

function selectedAncestors(items: readonly TreeItem[], selected: string): string[] | undefined {
  for (const item of items) {
    if (item.children?.length) {
      const ancestors = selectedAncestors(item.children, selected)
      if (ancestors) return [item.id, ...ancestors]
    } else if (item.id === selected) {
      return []
    }
  }
}

export function renderMenu<N>(node: MenuConfig, runtime: NativeRuntime<N>): N {
  const { read, change, el, text, button, id } = nativeHelpers(runtime)
  const selected = node.selected ?? read() ?? node.defaultSelected
  const layout = node.layout ?? (node.horizontal ? 'horizontal' : 'vertical')
  const activeBranches = new Set(typeof selected === 'string' ? selectedAncestors(node.items, selected) : undefined)
  const expanded = new Set(node.defaultExpanded)
  const dropdownGroup = layout === 'horizontal' ? `kfl-menu-${id}` : undefined
  const firstExpanded = dropdownGroup
    ? node.items.find(item => item.children?.length && expanded.has(item.id))?.id
    : undefined

  function renderItems(items: readonly TreeItem[], parentDisabled = false, group?: string): N[] {
    return items.map(item => {
      const disabled = parentDisabled || !!item.disabled
      if (!item.children?.length) {
        return el('li', { key: item.id }, button(item.label, {
          class: 'kfl-ui-menu-item',
          'data-menu-icon': item.icon,
          disabled,
          'aria-pressed': selected === item.id,
          onClick: () => change(node.changeAction, item.id, node.selected !== undefined),
        }))
      }

      const active = activeBranches.has(item.id)
      const open = group ? item.id === firstExpanded : expanded.has(item.id) || (layout === 'vertical' && active)
      return el('li', { key: item.id },
        el('details', { class: 'kfl-ui-menu-branch', name: group, open: open || undefined },
          text('summary', item.label, {
            class: 'kfl-ui-menu-item',
            'data-menu-icon': item.icon,
            'data-active': active ? 'true' : undefined,
            'aria-disabled': disabled || undefined,
            tabindex: disabled ? -1 : undefined,
            onClick: disabled ? (event: Event) => event.preventDefault() : undefined,
          }),
          el('ul', { class: 'kfl-ui-menu-children' }, ...renderItems(item.children, disabled)),
        ),
      )
    })
  }

  const layoutClass = layout === 'horizontal' ? 'kfl-ui-menu-inline' : 'kfl-ui-menu-vertical'
  return el('nav', { class: `kfl-ui-tree kfl-ui-menu ${layoutClass}`, 'aria-label': node.label },
    el('ul', {}, ...renderItems(node.items, false, dropdownGroup)))
}

import type { SchemaRenderContext } from '../../schema'
import type { TabsSchemaConfig } from './schema-types'

export function renderTabsSchema<N>(node: TabsSchemaConfig, { data, slot, component, componentAttrs, lookup, invoke, content }: SchemaRenderContext<N>): N {
  const panel = slot(node.panelSlot)
  return component('Tabs', {
    ...componentAttrs, items: node.items, activeId: lookup(node.activeIdFrom), defaultActiveId: node.defaultActiveId,
    onActiveChange: (value: string) => invoke(node.changeAction, { value }),
    renderPanel: (id: string) => panel ? panel({ node, data, id }) : content(node.items.find(item => item.id === id)?.content, id),
  })
}

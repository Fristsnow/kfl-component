import type { SchemaRenderContext } from '../../schema'
import type { SlotSchemaConfig } from './schema-types'

export function renderSlotSchema<N>(node: SlotSchemaConfig, { data, slot, content, element, attrs }: SchemaRenderContext<N>): N {
  const output = slot(node.name)
  const child = output ? output({ node, data }) : content(node.fallback)
  return element('div', { ...attrs, 'data-kfl-component': 'slot', class: node.className }, ...(child == null ? [] : [child]))
}

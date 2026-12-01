import type { SchemaRenderContext } from '../../schema'
import type { GroupSchemaConfig } from './schema-types'

export function renderGroupSchema<N>(node: GroupSchemaConfig, { element, attrs, styled, render, key }: SchemaRenderContext<N>): N {
  return element('div', { ...attrs, 'data-kfl-component': 'group', class: styled(node.layout === 'inline' ? 'kfl-dual-schema-group kfl-dual-schema-inline' : 'kfl-dual-schema-group') }, ...node.children.map((child, index) => render(child, key + '/' + (child.key ?? child.type + index))))
}

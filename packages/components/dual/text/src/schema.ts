import type { SchemaRenderContext } from '../../schema'
import type { TextSchemaConfig } from './schema-types'

export function renderTextSchema<N>(node: TextSchemaConfig, { element, attrs, styled, describe, lookup }: SchemaRenderContext<N>): N {
  return element('p', { ...attrs, 'data-kfl-component': 'text', class: styled('kfl-dual-schema-text'), children: describe(lookup(node.bind) ?? node.text) })
}

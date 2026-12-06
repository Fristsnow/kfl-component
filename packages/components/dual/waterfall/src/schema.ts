import type { SchemaRenderContext } from '../../schema'
import type { WaterfallSchemaConfig } from './schema-types'
import type { WaterfallRequest, WaterfallPage } from './types'

export function renderWaterfallSchema<N>(node: WaterfallSchemaConfig, { data, slot, component, componentAttrs, hasAction, invoke, render, key, content }: SchemaRenderContext<N>): N {
  const itemSlot = slot(node.itemSlot)
  return component('Waterfall', {
    ...componentAttrs, minColumnWidth: node.minColumnWidth, gap: node.gap, pageSize: node.pageSize,
    loadText: node.loadText, pendingText: node.pendingText, endText: node.endText, errorText: node.errorText,
    loadPage: node.loadAction && hasAction(node.loadAction) ? async (value: WaterfallRequest) => {
      const result = await invoke(node.loadAction, { value }) as WaterfallPage<unknown> | undefined
      if (!Array.isArray(result?.items) || typeof result.hasMore !== 'boolean') throw new TypeError('Invalid waterfall page')
      return result
    } : undefined,
    renderItem: itemSlot && ((item: unknown) => itemSlot({ node, data, item })),
    children: node.children !== undefined && typeof node.children !== 'string' && !('type' in node.children)
      ? node.children.map((child, index) => render(child, key + '/' + (child.key ?? child.type + index))) : content(node.children),
  })
}

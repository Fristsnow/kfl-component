import type { SchemaRenderContext } from '../../schema'
import type { TableSchemaConfig } from './schema-types'
import type { TableColumn } from './types'

export function renderTableSchema<N>(node: TableSchemaConfig, { data, slot, lookup, component, componentAttrs, describe, hasAction, invoke }: SchemaRenderContext<N>): N {
  const cell = slot(node.cellSlot)
  const header = slot(node.headerSlot)
  const empty = slot(node.emptySlot)
  const footer = slot(node.footerSlot)
  const expanded = slot(node.expandedSlot)
  const rows = lookup(node.rowsFrom) ?? node.rows ?? []
  return component('Table', {
    ...componentAttrs, rows: Array.isArray(rows) ? rows : [], columns: node.columns, caption: node.caption, emptyText: node.emptyText,
    rowKey: (row: Record<string, unknown>) => describe(row[node.rowKey]),
    renderHeader: header && ((column: TableColumn<Record<string, unknown>>) => header({ node, data, column })),
    renderEmpty: empty && (() => empty({ node, data })),
    renderFooter: footer && ((rows: readonly Record<string, unknown>[]) => footer({ node, data, rows })),
    renderExpanded: expanded && ((row: Record<string, unknown>) => expanded({ node, data, row })),
    renderCell: cell && ((row: Record<string, unknown>, column: { key: string; title: string }) => cell({ node, data, row, column })),
    actions: node.actions?.map(item => ({ ...item, disabled: item.disabled || !hasAction(item.action ?? item.id) })), actionsTitle: node.actionsTitle, pageSize: node.pageSize, height: node.height, scrollWidth: node.scrollWidth, fixedHeader: node.fixedHeader, virtual: node.virtual,
    selectable: node.selectable, onSelectionChange: (value: readonly (string | number)[]) => invoke(node.selectionAction, { value }),
    onAction: (action: string, row: Record<string, unknown>) =>
      invoke(node.actions?.find(item => item.id === action)?.action ?? action, { row, action }),
  })
}

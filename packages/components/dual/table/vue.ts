import type { VNodeChild, VNode } from 'vue'
import { component, vueView } from '../shared/vue'
import { createTableView } from './index'
import type { TableProps } from './index'

type TableSlots<Row extends object> = {
  cell?: (props: { row: Row; column: TableProps<VNodeChild, Row>['columns'][number] }) => VNode[]
  header?: (props: { column: TableProps<VNodeChild, Row>['columns'][number] }) => VNode[]
  empty?: () => VNode[]
  footer?: (props: { rows: readonly Row[] }) => VNode[]
  expanded?: (props: { row: Row }) => VNode[]
}

type VueTable = <Row extends object>(
  props: Pick<TableProps<VNodeChild, Row>, 'rows'> & Omit<TableProps<VNodeChild, NoInfer<Row>>, 'rows'>,
) => VNode & { __ctx?: { slots: TableSlots<Row> } }

export const Table = component<TableProps<VNodeChild>>(
  'KflTable', ['className', 'rows', 'columns', 'rowKey', 'renderCell', 'renderHeader', 'renderEmpty', 'renderFooter', 'renderExpanded', 'emptyText', 'caption', 'actions', 'actionsTitle', 'pageSize', 'height', 'scrollWidth', 'fixedHeader', 'virtual', 'onAction', 'selectable', 'onSelectionChange'],
  (props, slots) => { const render = createTableView(vueView); return () => render<Record<string, unknown>>({
    ...props,
    renderHeader: props.renderHeader ?? (slots.header && (column => slots.header?.({ column }))),
    renderEmpty: props.renderEmpty ?? slots.empty,
    renderFooter: props.renderFooter ?? (slots.footer && (rows => slots.footer?.({ rows }))),
    renderExpanded: props.renderExpanded ?? (slots.expanded && (row => slots.expanded?.({ row }))),
    renderCell: props.renderCell ?? (slots.cell && ((row, column) => slots.cell?.({ row, column }))),
  }) },
) as unknown as VueTable

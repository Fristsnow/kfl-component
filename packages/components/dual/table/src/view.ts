import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { TableProps } from './types'

export function createTableView<N>({ state, ref, el }: View<N>) {
  const [sort, setSort] = state<{ key: string; direction: 'ascending' | 'descending' } | undefined>(undefined)
  const [page, setPage] = state(1)
  const [filters, setFilters] = state<Record<string, string>>({})
  const [expanded, setExpanded] = state<readonly (string | number)[]>([])
  const [selected, setSelected] = state<readonly (string | number)[]>([])
  const [scrollTop, setScrollTop] = state(0)
  const viewport = ref<HTMLDivElement | null>(null)
  const goToPage = (next: number) => {
    setPage(next)
    setScrollTop(0)
    if (viewport.current) viewport.current.scrollTop = 0
  }
  return <Row extends object>(props: TableProps<N, Row>) => {
    const columns = props.columns.filter(column => !column.hidden)
    const activeFilters = columns.filter(column => column.filters?.length && filters()[column.key])
    const filtered = activeFilters.length ? props.rows.filter(row => activeFilters.every(column =>
      String(row[column.key]) === filters()[column.key])) : props.rows
    const active = sort()
    const sortColumn = active && columns.find(column => column.sortable && column.key === active.key)
    const rows = sortColumn && active ? [...filtered].sort((left, right) => {
      const a = left[sortColumn.key]
      const b = right[sortColumn.key]
      if (a == null || b == null) return a == null ? (b == null ? 0 : 1) : -1
      const order = typeof a === 'number' && typeof b === 'number'
        ? a - b
        : String(a).localeCompare(String(b), undefined, { numeric: true })
      return active.direction === 'ascending' ? order : -order
    }) : filtered
    const size = Math.floor(props.pageSize ?? 0)
    const paginated = Number.isFinite(size) && size > 0
    const totalPages = paginated ? Math.max(1, Math.ceil(rows.length / size)) : 1
    const currentPage = Math.min(page(), totalPages)
    const pageRows = paginated ? rows.slice((currentPage - 1) * size, currentPage * size) : rows
    const virtual = !!props.virtual
    const options = typeof props.virtual === 'object' ? props.virtual : undefined
    const positive = (value: number | undefined, fallback: number) => value && Number.isFinite(value) && value > 0 ? value : fallback
    const height = positive(props.height, 360)
    const rowHeight = positive(options?.rowHeight, 48)
    const overscan = Math.ceil(positive(options?.overscan, 4))
    const windowSize = Math.ceil(height / rowHeight) + overscan * 2
    const start = virtual ? Math.min(Math.max(0, pageRows.length - windowSize), Math.max(0, Math.floor(scrollTop() / rowHeight) - overscan)) : 0
    const end = virtual ? Math.min(pageRows.length, start + windowSize) : pageRows.length
    const visibleRows = pageRows.slice(start, end)
    const canExpand = !virtual && !!props.renderExpanded
    const hasActions = !!props.actions?.length
    const colspan = Math.max(1, columns.length + Number(hasActions) + Number(!!props.selectable) + Number(canExpand))
    const pageKeys = pageRows.map(props.rowKey)
    const keys = new Set(selected())
    const selectedCount = pageKeys.filter(key => keys.has(key)).length
    const toggleSelection = (toggleKeys: readonly (string | number)[], checked: boolean) => {
      for (const key of toggleKeys) {
        if (checked) keys.add(key)
        else keys.delete(key)
      }
      const next = [...keys]
      setSelected(next)
      props.onSelectionChange?.(next)
    }
    const offsets = new Map<string, number>()
    for (const side of ['left', 'right'] as const) {
      let offset = 0
      const ordered = side === 'left' ? columns : [...columns].reverse()
      for (const column of ordered) {
        if (column.fixed !== side) continue
        offsets.set(column.key, offset)
        offset += Number.parseFloat(column.width ?? '') || 140
      }
    }
    const columnAttrs = (column: typeof columns[number]) => ({
      class: column.fixed ? 'kfl-dual-fixed-column' : undefined,
      style: column.fixed ? { width: column.width ?? '140px', minWidth: column.width ?? '140px', [column.fixed]: offsets.get(column.key) + 'px' } : { width: column.width },
    })
    const spacer = (count: number, key: string) => count > 0 && el('tr', { key, 'aria-hidden': 'true', class: 'kfl-dual-spacer' },
      el('td', { colspan, style: { height: count * rowHeight + 'px' } }))
    return el('div', { 'data-kfl-component': 'table', class: joinClassNames('kfl-dual-table-wrap', props.className), 'data-kfl-part': 'table-root' },
      el('div', {
        class: 'kfl-dual-table-scroll' + (props.fixedHeader ? ' kfl-dual-fixed-header' : '') + (virtual ? ' kfl-dual-virtual' : ''),
        style: { maxHeight: props.height || virtual || props.fixedHeader ? height + 'px' : undefined, '--kfl-row-height': rowHeight + 'px' },
        ref: (element: HTMLDivElement | null) => { viewport.current = element },
        onScroll: virtual ? (event: Event) => {
          const offset = Math.floor((event.currentTarget as HTMLDivElement).scrollTop / rowHeight) * rowHeight
          if (offset !== scrollTop()) setScrollTop(offset)
        } : undefined,
        tabindex: virtual || props.fixedHeader ? 0 : undefined,
        role: virtual || props.fixedHeader ? 'region' : undefined,
        'aria-label': virtual || props.fixedHeader ? props.caption ?? '表格滚动区' : undefined,
      },
      el('table', {
        class: 'kfl-dual-table', 'data-kfl-part': 'table',
        'aria-rowcount': virtual ? pageRows.length + 1 + Number(!!props.renderFooter) : undefined,
        style: { minWidth: props.scrollWidth && Number.isFinite(props.scrollWidth) && props.scrollWidth > 0 ? props.scrollWidth + 'px' : undefined },
      },
        props.caption && el('caption', null, props.caption),
        el('thead', { 'data-kfl-part': 'table-header' }, el('tr', null, canExpand && el('th', { scope: 'col', class: 'kfl-dual-selection' }, '详情'), props.selectable && el('th', { scope: 'col', class: 'kfl-dual-selection' }, el('input', {
          type: 'checkbox', 'aria-label': '选择当前页', checked: pageKeys.length > 0 && selectedCount === pageKeys.length,
          disabled: !pageKeys.length,
          ref: (input: HTMLInputElement | null) => { if (input) input.indeterminate = selectedCount > 0 && selectedCount < pageKeys.length },
          onFieldChange: (event: Event) => toggleSelection(pageKeys, (event.currentTarget as HTMLInputElement).checked),
        })), columns.map(column => {
          const direction = sortColumn?.key === column.key ? active?.direction : undefined
          return el('th', { key: column.key, scope: 'col', 'aria-sort': direction, ...columnAttrs(column) },
            column.sortable ? el('button', {
              type: 'button', class: 'kfl-dual-sort',
              onClick: () => {
                setSort({ key: column.key, direction: direction === 'ascending' ? 'descending' : 'ascending' })
                goToPage(1)
              },
            }, props.renderHeader?.(column) ?? column.title, el('span', { 'aria-hidden': 'true' }, direction === 'ascending' ? ' ↑' : direction === 'descending' ? ' ↓' : ' ↕'))
              : props.renderHeader?.(column) ?? column.title,
            column.filters?.length ? el('select', {
              class: 'kfl-dual-filter', 'aria-label': '筛选' + column.title, value: filters()[column.key] ?? '',
              onFieldChange: (event: Event) => {
                setFilters({ ...filters(), [column.key]: (event.currentTarget as HTMLSelectElement).value })
                goToPage(1)
              },
            }, el('option', { value: '' }, '全部'), column.filters.map(item => el('option', { key: item.value, value: item.value }, item.label))) : null)
        }), hasActions && el('th', { scope: 'col' }, props.actionsTitle ?? '操作'))),
        el('tbody', { 'data-kfl-part': 'table-body' }, spacer(start, 'top'), visibleRows.length ? visibleRows.flatMap((row, index) => {
          const rowKey = props.rowKey(row)
          const isExpanded = canExpand && expanded().includes(rowKey)
          const rowNode = el('tr', { key: rowKey, 'aria-rowindex': virtual ? start + index + 2 : undefined, class: props.selectable && keys.has(rowKey) ? 'kfl-dual-selected' : undefined },
            canExpand && el('td', { class: 'kfl-dual-selection' }, el('button', {
              class: 'kfl-dual-row-action', type: 'button', 'aria-expanded': isExpanded,
              'aria-label': (isExpanded ? '收起行 ' : '展开行 ') + rowKey,
              onClick: () => setExpanded(isExpanded ? expanded().filter(key => key !== rowKey) : [...expanded(), rowKey]),
            }, isExpanded ? '−' : '+')),
            props.selectable && el('td', { class: 'kfl-dual-selection' }, el('input', {
              type: 'checkbox', checked: keys.has(props.rowKey(row)), 'aria-label': '选择行 ' + props.rowKey(row),
              onFieldChange: (event: Event) => toggleSelection([props.rowKey(row)], (event.currentTarget as HTMLInputElement).checked),
            })), columns.map(column =>
            el('td', { key: column.key, ...columnAttrs(column) }, el('div', { class: 'kfl-dual-cell' }, props.renderCell
              ? props.renderCell(row, column)
              : String(row[column.key] ?? '')))),
          hasActions && el('td', null, el('div', { class: 'kfl-dual-row-actions', 'data-kfl-part': 'row-actions' },
            props.actions?.map(action => el('button', {
              key: action.id, type: 'button', class: 'kfl-dual-row-action kfl-dual-action-' + (action.variant ?? 'default'),
              disabled: action.disabled || !props.onAction,
              onClick: () => props.onAction?.(action.id, row),
            }, action.label)))))
          return isExpanded ? [rowNode, el('tr', { key: 'expanded:' + typeof rowKey + ':' + rowKey }, el('td', { colspan }, props.renderExpanded?.(row)))] : [rowNode]
        }) : el('tr', null, el('td', { colspan }, props.renderEmpty?.() ?? props.emptyText ?? '暂无数据')), spacer(pageRows.length - end, 'bottom')),
        props.renderFooter && el('tfoot', null, el('tr', null, el('td', { colspan }, props.renderFooter(rows)))))),
      paginated && el('nav', { class: 'kfl-dual-pagination', 'aria-label': '表格分页' },
        el('button', { type: 'button', class: 'kfl-dual-row-action', disabled: currentPage === 1, onClick: () => goToPage(currentPage - 1) }, '上一页'),
        el('span', { 'aria-live': 'polite' }, currentPage + ' / ' + totalPages),
        el('button', { type: 'button', class: 'kfl-dual-row-action', disabled: currentPage === totalPages, onClick: () => goToPage(currentPage + 1) }, '下一页')))
  }
}

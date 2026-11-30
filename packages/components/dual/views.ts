import type {
  AsyncButtonProps, FormProps, FormValue, ImageProps, OverlayProps,
  TableProps, TabsProps, TransitionProps, WaterfallProps,
} from './types'

export interface View<N> {
  el: (tag: string, props: Record<string, unknown> | null, ...children: unknown[]) => N
  state: <T>(initial: T) => [() => T, (value: T) => void]
  ref: <T>(initial: T) => { current: T }
  id: () => string
  afterRender: (callback: () => void) => void
  onDispose: (callback: () => void) => void
}

export function createViews<N>({ el, state, ref, id, afterRender, onDispose }: View<N>) {
  function table() {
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
      return el('div', { class: 'kfl-dual-table-wrap', 'data-kfl-part': 'table-root' },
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

  function form() {
    const prefix = id()
    return (props: FormProps) => el('form', {
      class: 'kfl-dual-form', 'data-kfl-part': 'form',
      onSubmit: (event: Event) => {
        event.preventDefault()
        props.onSubmit({ ...props.values })
      },
    }, props.fields.map(field => {
      const inputId = prefix + '-' + field.name
      const value = props.values[field.name]
      const type = field.type ?? 'text'
      const update = (event: Event) => {
        const input = event.currentTarget as HTMLInputElement
        let next: FormValue = input.value
        if (type === 'checkbox') next = input.checked
        if (type === 'number' && input.value !== '') next = input.valueAsNumber
        props.onValuesChange({ ...props.values, [field.name]: next })
      }
      const attrs = { 'data-kfl-part': 'form-control', id: inputId, name: field.name, required: field.required, disabled: field.disabled, onFieldChange: update }
      const textValue = typeof value === 'boolean' ? '' : value ?? ''
      let control: N
      if (type === 'select') {
        control = el('select', { ...attrs, value: textValue },
          el('option', { value: '', disabled: field.required }, '请选择'),
          field.options?.map(option => el('option', { key: option.value, value: option.value }, option.label)))
      } else if (type === 'textarea') {
        control = el('textarea', { ...attrs, value: textValue })
      } else if (type === 'checkbox') {
        control = el('input', { ...attrs, type, checked: value === true })
      } else {
        control = el('input', { ...attrs, type, value: textValue })
      }
      return el('div', { key: field.name, class: type === 'checkbox' ? 'kfl-dual-check' : 'kfl-dual-field' },
        el('label', { for: inputId }, field.label), control)
    }), el('button', { class: 'kfl-dual-button', type: 'submit' }, props.submitText ?? '提交'))
  }

  function overlay(props: () => OverlayProps<N>, isOpen = () => props().open) {
    const heading = id()
    const dialog = ref<HTMLDialogElement | null>(null)
    afterRender(() => {
      const element = dialog.current
      if (element && isOpen() !== element.open) {
        if (isOpen()) element.showModal()
        else element.close()
      }
    })
    return () => {
      const { title, variant = 'dialog', children, footer, onOpenChange, closeOnBackdrop } = props()
      return el('dialog', {
        ref: (element: HTMLDialogElement | null) => { dialog.current = element },
        class: 'kfl-dual-overlay kfl-dual-' + variant, 'data-kfl-part': 'overlay',
        'aria-labelledby': heading,
        onCancel: (event: Event) => { event.preventDefault(); onOpenChange(false) },
        onClick: (event: MouseEvent) => {
          if (!closeOnBackdrop || event.target !== event.currentTarget) return
          const rect = (event.currentTarget as HTMLDialogElement).getBoundingClientRect()
          if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) onOpenChange(false)
        },
      }, el('header', { 'data-kfl-part': 'overlay-header' }, el('h2', { id: heading }, title),
        el('button', { type: 'button', class: 'kfl-dual-close', 'aria-label': '关闭', onClick: () => onOpenChange(false) }, '×')),
      el('div', { class: 'kfl-dual-overlay-content', 'data-kfl-part': 'overlay-content' }, children),
      footer != null && el('footer', { 'data-kfl-part': 'overlay-footer' }, footer))
    }
  }

  function image() {
    const [failedSrc, setFailedSrc] = state<string | undefined>(undefined)
    const [failedFallback, setFailedFallback] = state<string | undefined>(undefined)
    return ({ src, alt, fallbackSrc, width, height, fit = 'cover', loading = 'lazy' }: ImageProps) => {
      const failed = failedSrc() === src
      const usingFallback = failed && !!fallbackSrc && fallbackSrc !== src
      const fallbackKey = JSON.stringify([src, fallbackSrc])
      if (failed && (!usingFallback || failedFallback() === fallbackKey)) {
        return el('span', {
          class: 'kfl-dual-image kfl-dual-image-error', role: alt ? 'img' : undefined,
          'aria-label': alt || undefined, 'aria-hidden': alt ? undefined : 'true', style: { width: width === undefined ? undefined : width + 'px', height: height === undefined ? undefined : height + 'px' },
        }, alt)
      }
      const effectiveSrc = usingFallback ? fallbackSrc : src
      return el('img', {
        key: effectiveSrc, class: 'kfl-dual-image', src: effectiveSrc, alt, width, height, loading, style: { objectFit: fit },
        onError: () => usingFallback ? setFailedFallback(fallbackKey) : setFailedSrc(src),
      })
    }
  }

  function asyncButton() {
    const running = ref(false)
    const [pending, setPending] = state(false)
    const [failed, setFailed] = state(false)
    return ({ action, children, disabled, onError, pendingText = '处理中…', errorText = '操作失败，请重试' }: AsyncButtonProps<N>) =>
      el('span', { class: 'kfl-dual-async' },
        el('button', {
          type: 'button', class: 'kfl-dual-button', disabled: disabled || pending(), 'aria-busy': pending(),
          onClick: async () => {
            if (disabled || running.current) return
            running.current = true
            setPending(true)
            setFailed(false)
            try {
              await action()
            } catch (error) {
              setFailed(true)
              onError?.(error)
            } finally {
              running.current = false
              setPending(false)
            }
          },
        }, pending() ? pendingText : children ?? '执行'),
        failed() && el('span', { class: 'kfl-dual-error', role: 'alert' }, errorText))
  }

  function waterfall<Item>() {
    const [items, setItems] = state<readonly Item[]>([])
    const [pending, setPending] = state(false)
    const [more, setMore] = state(true)
    const [failed, setFailed] = state(false)
    const page = ref(1)
    const request = ref<AbortController | null>(null)
    onDispose(() => {
      request.current?.abort()
      request.current = null
    })
    return (props: WaterfallProps<N, Item>) => {
      const { children, minColumnWidth = 220, gap = 16, loadPage, renderItem } = props
      const cards = el('div', {
        class: 'kfl-dual-waterfall',
        style: { columnWidth: Math.max(1, minColumnWidth) + 'px', columnGap: Math.max(0, gap) + 'px', '--kfl-dual-gap': Math.max(0, gap) + 'px' },
      }, children, items().map((item, index) => el('div', { key: index }, renderItem?.(item) ?? String(item))))
      if (!loadPage) return cards

      const loadMore = async () => {
        if (request.current || !more()) return
        const controller = new AbortController()
        request.current = controller
        setPending(true)
        setFailed(false)
        try {
          const size = props.pageSize ?? 12
          const result = await loadPage({ page: page.current, pageSize: Number.isFinite(size) ? Math.max(1, Math.floor(size)) : 12, signal: controller.signal })
          if (controller.signal.aborted) return
          setItems([...items(), ...result.items])
          page.current += 1
          setMore(result.hasMore)
        } catch {
          if (!controller.signal.aborted) setFailed(true)
        } finally {
          if (request.current === controller) {
            request.current = null
            setPending(false)
          }
        }
      }
      return el('div', { class: 'kfl-dual-waterfall-paged' }, cards,
        el('div', { class: 'kfl-dual-waterfall-controls' },
          more()
            ? el('button', { type: 'button', class: 'kfl-dual-button', disabled: pending(), 'aria-busy': pending(), onClick: loadMore },
              pending() ? props.pendingText ?? '加载中…' : props.loadText ?? '加载更多')
            : el('span', { role: 'status' }, props.endText ?? '已加载全部'),
          failed() && el('span', { role: 'alert', class: 'kfl-dual-error' }, props.errorText ?? '加载失败，请重试')))
    }
  }

  function transition({ show, effect = 'fade', duration = 180, children }: TransitionProps<N>) {
    const milliseconds = Number.isFinite(duration) ? Math.max(0, duration) : 180
    return el('div', {
      class: 'kfl-dual-transition kfl-dual-transition-' + effect,
      'data-show': show ? 'true' : 'false',
      'aria-hidden': show ? undefined : 'true',
      style: { '--kfl-transition-duration': milliseconds + 'ms' },
      ref: (element: HTMLDivElement | null) => { if (element) element.inert = !show },
    }, el('div', { class: 'kfl-dual-transition-content' }, children))
  }

  function tabs(initial: string | undefined) {
    const prefix = id()
    const [selected, setSelected] = state(initial)
    return ({ items, activeId, onActiveChange, renderPanel }: TabsProps<N>) => {
      const enabled = items.filter(item => !item.disabled)
      const current = enabled.find(item => item.id === (activeId ?? selected())) ?? enabled[0]
      const select = (next: string) => {
        if (next === current?.id) return
        if (activeId === undefined) setSelected(next)
        onActiveChange?.(next)
      }
      return el('div', { class: 'kfl-dual-tabs' },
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

  return { table, form, overlay, image, asyncButton, waterfall, tabs, transition }
}

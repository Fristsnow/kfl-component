import { renderNative } from './native'
import type { NativeNode } from './native'
import type { FormField, FormValues, ImageProps, TableAction, TableColumn, TransitionProps, WaterfallPage, WaterfallRequest } from './types'

export type SchemaData = Readonly<Record<string, unknown>>
export interface SchemaActionContext {
  node: SchemaNode
  data: SchemaData
  value?: unknown
  row?: Record<string, unknown>
  action?: string
}
export type SchemaActions = Readonly<Record<string, (context: SchemaActionContext) => unknown>>
export interface SchemaSlotContext {
  node: SchemaNode
  data: SchemaData
  id?: string
  row?: Record<string, unknown>
  rows?: readonly Record<string, unknown>[]
  column?: { key: string; title: string }
  item?: unknown
}
export type SchemaSlots<N> = Readonly<Partial<Record<string, (context: SchemaSlotContext) => N>>>

export interface SchemaAppearance {
  scope?: string
  className?: string
  style?: Readonly<Record<string, string | number>>
}

interface NodeBase<T extends string> {
  type: T
  key?: string
  appearance?: SchemaAppearance
}
export type SchemaContent = string | SchemaNode | readonly SchemaNode[]

export type SchemaNode =
  | NativeNode
  | (NodeBase<'group'> & { children: readonly SchemaNode[]; layout?: 'stack' | 'inline' })
  | (NodeBase<'text'> & { text: string; bind?: string })
  | (NodeBase<'slot'> & { name: string; fallback?: SchemaContent })
  | (NodeBase<'button'> & { label: string; action: string; disabled?: boolean; disabledFrom?: string })
  | (NodeBase<'table'> & {
      rows?: readonly Record<string, unknown>[]
      rowsFrom?: string
      columns: readonly TableColumn<Record<string, unknown>>[]
      rowKey: string
      caption?: string
      emptyText?: string
      cellSlot?: string
      headerSlot?: string
      emptySlot?: string
      footerSlot?: string
      expandedSlot?: string
      actionsTitle?: string
      selectable?: boolean
      selectionAction?: string
      pageSize?: number
      height?: number
      scrollWidth?: number
      fixedHeader?: boolean
      virtual?: boolean | { rowHeight?: number; overscan?: number }
      actions?: readonly (TableAction & { action?: string })[]
    })
  | (NodeBase<'form'> & {
      fields: readonly FormField[]
      values?: FormValues
      valuesFrom?: string
      changeAction?: string
      submitAction: string
      submitText?: string
    })
  | (NodeBase<'overlay'> & {
      title: string
      titleFrom?: string
      variant?: 'dialog' | 'drawer'
      open?: boolean
      openFrom?: string
      changeAction: string
      closeOnBackdrop?: boolean
      children?: SchemaContent
      footer?: SchemaContent
    })
  | (NodeBase<'image'> & ImageProps)
  | (NodeBase<'asyncButton'> & {
      action: string
      errorAction?: string
      label: string
      disabled?: boolean
      disabledFrom?: string
      pendingText?: string
      errorText?: string
    })
  | (NodeBase<'waterfall'> & { minColumnWidth?: number; gap?: number; children?: SchemaContent; loadAction?: string; pageSize?: number; itemSlot?: string; loadText?: string; pendingText?: string; endText?: string; errorText?: string })
  | (NodeBase<'transition'> & Pick<TransitionProps<never>, 'effect' | 'duration'> & { show?: boolean; showFrom?: string; children: SchemaContent })
  | (NodeBase<'tabs'> & {
      items: readonly { id: string; label: string; disabled?: boolean; content?: SchemaContent }[]
      activeIdFrom?: string
      defaultActiveId?: string
      changeAction?: string
      panelSlot?: string
    })

export interface SchemaProps<N> {
  config: SchemaNode
  data?: SchemaData
  actions?: SchemaActions
  slots?: SchemaSlots<N>
  appearance?: SchemaAppearance
}

type ComponentType = 'Table' | 'Form' | 'Overlay' | 'Image' | 'AsyncButton' | 'Waterfall' | 'Tabs' | 'Transition'
export interface SchemaFormState {
  values: ReadonlyMap<string, FormValues>
  update: (key: string, value: FormValues) => void
  controls: ReadonlyMap<string, unknown>
  updateControl: (key: string, value: unknown) => void
  id: string
}

interface SchemaRenderer<N> {
  element: (tag: string, props: Record<string, unknown>, ...children: N[]) => N
  component: (name: ComponentType, props: Record<string, unknown>) => N
}

export function renderSchema<N>({ element, component }: SchemaRenderer<N>, {
  config, data = {}, actions = {}, slots = {}, appearance,
}: SchemaProps<N>, forms: SchemaFormState): N {
  const lookup = (key: string | undefined) =>
    key && Object.prototype.hasOwnProperty.call(data, key) ? data[key] : undefined
  const describe = (value: unknown) => value == null ? '' : String(value)
  const renderText = (text: string) => element('span', { class: 'kfl-dual-schema-text', children: text })

  function scope(styles: SchemaAppearance, child: N, key?: string): N {
    return element('div', {
      key,
      class: ['kfl-style-scope', styles.className].filter(Boolean).join(' '),
      'data-kfl-scope': styles.scope,
      style: styles.style,
    }, child)
  }

  function render(node: SchemaNode, key: string = node.key ?? node.type): N {
    const child = renderNode(node, key)
    return node.appearance ? scope(node.appearance, child, node.key ?? key) : child
  }

  function renderNode(node: SchemaNode, key: string): N {
    const attrs = { key: node.key ?? key }
    const hasAction = (name: string) => Object.prototype.hasOwnProperty.call(actions, name)
    const invoke = (name: string | undefined, context: Omit<SchemaActionContext, 'node' | 'data'> = {}) =>
      name && hasAction(name) ? actions[name]?.({ node, data, ...context }) : undefined
    const slot = (name: string | undefined) => name && Object.prototype.hasOwnProperty.call(slots, name) ? slots[name] : undefined

    function content(value: SchemaContent | undefined, part = 'content'): N | undefined {
      if (typeof value === 'string') return renderText(value)
      if (value === undefined) return undefined
      if ('type' in value) return render(value, key + '/' + part + '/' + (value.key ?? value.type))
      return element('div', { class: 'kfl-dual-schema-group' }, ...value.map((child, index) => render(child, key + '/' + part + '/' + (child.key ?? child.type + index))))
    }

    switch (node.type) {
      case 'group':
        return element('div', { ...attrs, class: node.layout === 'inline' ? 'kfl-dual-schema-group kfl-dual-schema-inline' : 'kfl-dual-schema-group' }, ...node.children.map((child, index) => render(child, key + '/' + (child.key ?? child.type + index))))
      case 'text':
        return element('p', { ...attrs, class: 'kfl-dual-schema-text', children: describe(lookup(node.bind) ?? node.text) })
      case 'slot': {
        const output = slot(node.name)
        const child = output ? output({ node, data }) : content(node.fallback)
        return element('div', attrs, ...(child == null ? [] : [child]))
      }
      case 'button':
        return element('button', { ...attrs, type: 'button', class: 'kfl-dual-button kfl-dual-config-button',
          disabled: !hasAction(node.action) || Boolean(lookup(node.disabledFrom) ?? node.disabled), onClick: () => invoke(node.action), children: node.label })
      case 'table': {
        const cell = slot(node.cellSlot)
        const header = slot(node.headerSlot)
        const empty = slot(node.emptySlot)
        const footer = slot(node.footerSlot)
        const expanded = slot(node.expandedSlot)
        const rows = lookup(node.rowsFrom) ?? node.rows ?? []
        return component('Table', {
          ...attrs, rows: Array.isArray(rows) ? rows : [], columns: node.columns, caption: node.caption, emptyText: node.emptyText,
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
      case 'form':
        return component('Form', {
          ...attrs, fields: node.fields, values: lookup(node.valuesFrom) ?? forms.values.get(key) ?? node.values ?? {}, submitText: node.submitText,
          onValuesChange: (value: FormValues) => {
            if (!node.valuesFrom) forms.update(key, value)
            invoke(node.changeAction, { value })
          },
          onSubmit: (value: FormValues) => invoke(node.submitAction, { value }),
        })
      case 'overlay':
        return component('Overlay', {
          ...attrs, title: describe(lookup(node.titleFrom) ?? node.title), variant: node.variant, open: !!(lookup(node.openFrom) ?? node.open),
          closeOnBackdrop: node.closeOnBackdrop, children: content(node.children), footer: content(node.footer, 'footer'),
          onOpenChange: (value: boolean) => invoke(node.changeAction, { value }),
        })
      case 'image': {
        const { type: _type, key: _key, appearance: _appearance, ...image } = node
        return component('Image', { ...attrs, ...image })
      }
      case 'asyncButton':
        return component('AsyncButton', {
          ...attrs, children: renderText(node.label), disabled: !hasAction(node.action) || Boolean(lookup(node.disabledFrom) ?? node.disabled),
          pendingText: node.pendingText, errorText: node.errorText,
          action: async () => invoke(node.action), onError: (value: unknown) => invoke(node.errorAction, { value }),
        })
      case 'waterfall': {
        const itemSlot = slot(node.itemSlot)
        return component('Waterfall', {
          ...attrs, minColumnWidth: node.minColumnWidth, gap: node.gap, pageSize: node.pageSize,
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
      case 'transition':
        return component('Transition', { ...attrs, show: !!(lookup(node.showFrom) ?? node.show), effect: node.effect, duration: node.duration, children: content(node.children) })
      case 'tabs': {
        const panel = slot(node.panelSlot)
        return component('Tabs', {
          ...attrs, items: node.items, activeId: lookup(node.activeIdFrom), defaultActiveId: node.defaultActiveId,
          onActiveChange: (value: string) => invoke(node.changeAction, { value }),
          renderPanel: (id: string) => panel ? panel({ node, data, id }) : content(node.items.find(item => item.id === id)?.content, id),
        })
      }
      default: {
        const bound = Object.fromEntries(Object.entries(node.propsFrom ?? {})
          .filter(([name]) => name !== 'type' && name !== 'key')
          .map(([name, key]) => [name, lookup(key)])
          .filter(([, value]) => value !== undefined))
        const rendered = renderNative({ ...node, ...bound }, {
          element, content,
          read: () => forms.controls.get(key),
          write: value => forms.updateControl(key, value),
          invoke: (action, value) => invoke(action, { value }),
          id: forms.id + '-' + encodeURIComponent(key),
        })
        return element('div', { ...attrs, id: node.anchorId, class: node.type === 'affix' ? 'kfl-ui-native kfl-ui-affix-root' : 'kfl-ui-native', style: node.type === 'affix' ? { '--kfl-affix-offset': (Number.isFinite(node.offset) ? node.offset : 0) + 'px' } : undefined, 'data-kfl-component': node.type }, rendered)
      }
    }
  }

  const root = render(config)
  return appearance ? scope(appearance, root) : root
}

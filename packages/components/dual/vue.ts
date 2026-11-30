import { defineComponent, h, onMounted, onUpdated, onBeforeUnmount, shallowRef, useId } from 'vue'
import type { Component, Slots, VNode, VNodeChild } from 'vue'
import { createViews } from './views'
import { renderSchema } from './schema'
import type { SchemaProps } from './schema'
import type { AsyncButtonProps, FormProps, FormValues, ImageProps, OverlayProps, TableProps, TabsProps, TransitionProps, WaterfallProps } from './types'

const views = createViews<VNodeChild>({
  el(tag, props, ...children) {
    if (!props) return h(tag, children as VNodeChild[])
    const { onFieldChange, onKeyDown, ...attrs } = props
    if (onKeyDown) attrs.onKeydown = onKeyDown
    if (onFieldChange) {
      if (tag === 'select' || attrs.type === 'checkbox') attrs.onChange = onFieldChange
      else attrs.onInput = onFieldChange
    }
    return h(tag, attrs, children as VNodeChild[])
  },
  state<T>(initial: T) {
    const value = shallowRef<T>(initial)
    return [() => value.value, next => { value.value = next }]
  },
  ref: initial => ({ current: initial }),
  id: useId,
  onDispose: onBeforeUnmount,
  afterRender(callback) {
    onMounted(callback)
    onUpdated(callback)
  },
})

function component<P extends object>(
  name: string,
  keys: (keyof P & string)[],
  setup: (props: P, slots: Slots) => () => VNodeChild,
  booleanKeys: (keyof P & string)[] = [],
) {
  const props = Object.fromEntries(keys.map(key => [key, booleanKeys.includes(key) ? Boolean : null]))
  return defineComponent({
    name,
    props,
    setup: (values, { slots }) => setup(values as P, slots),
  }) as unknown as new () => { $props: P; $slots: Slots; $el: HTMLElement }
}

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
  'KflTable', ['rows', 'columns', 'rowKey', 'renderCell', 'renderHeader', 'renderEmpty', 'renderFooter', 'renderExpanded', 'emptyText', 'caption', 'actions', 'actionsTitle', 'pageSize', 'height', 'scrollWidth', 'fixedHeader', 'virtual', 'onAction', 'selectable', 'onSelectionChange'],
  (props, slots) => { const render = views.table(); return () => render<Record<string, unknown>>({
    ...props,
    renderHeader: props.renderHeader ?? (slots.header && (column => slots.header?.({ column }))),
    renderEmpty: props.renderEmpty ?? slots.empty,
    renderFooter: props.renderFooter ?? (slots.footer && (rows => slots.footer?.({ rows }))),
    renderExpanded: props.renderExpanded ?? (slots.expanded && (row => slots.expanded?.({ row }))),
    renderCell: props.renderCell ?? (slots.cell && ((row, column) => slots.cell?.({ row, column }))),
  }) },
) as unknown as VueTable
export const Form = component<FormProps>(
  'KflForm', ['fields', 'values', 'onValuesChange', 'onSubmit', 'submitText'],
  props => { const render = views.form(); return () => render(props) },
)
export const Overlay = component<OverlayProps<VNodeChild>>(
  'KflOverlay', ['open', 'title', 'variant', 'onOpenChange', 'closeOnBackdrop', 'children', 'footer'],
  (props, slots) => {
    return views.overlay(() => ({ ...props, children: slots.default?.() ?? props.children, footer: slots.footer?.() ?? props.footer }), () => props.open)
  }, ['open', 'closeOnBackdrop'],
)
export const Image = component<ImageProps>(
  'KflImage', ['src', 'alt', 'fallbackSrc', 'width', 'height', 'fit', 'loading'],
  props => { const render = views.image(); return () => render(props) },
)
export const AsyncButton = component<AsyncButtonProps<VNodeChild>>(
  'KflAsyncButton', ['action', 'onError', 'disabled', 'pendingText', 'errorText', 'children'],
  (props, slots) => { const render = views.asyncButton(); return () => render({ ...props, children: slots.default?.() ?? props.children }) },
  ['disabled'],
)
export const Waterfall = component<WaterfallProps<VNodeChild>>(
  'KflWaterfall', ['children', 'minColumnWidth', 'gap', 'pageSize', 'loadPage', 'renderItem', 'loadText', 'pendingText', 'endText', 'errorText'],
  (props, slots) => {
    const render = views.waterfall()
    return () => render({ ...props, children: slots.default?.() ?? props.children, renderItem: props.renderItem ?? (slots.item && (item => slots.item?.({ item }))) })
  },
)
export const Transition = component<TransitionProps<VNodeChild>>(
  'KflTransition', ['show', 'effect', 'duration', 'children'],
  (props, slots) => () => views.transition({ ...props, children: slots.default?.() ?? props.children }),
  ['show'],
)

type VueTabsProps = Omit<TabsProps<VNodeChild>, 'renderPanel'> & Partial<Pick<TabsProps<VNodeChild>, 'renderPanel'>>
export const Tabs = component<VueTabsProps>(
  'KflTabs', ['items', 'activeId', 'defaultActiveId', 'onActiveChange', 'renderPanel'],
  (props, slots) => {
    const render = views.tabs(props.defaultActiveId)
    return () => render({ ...props, renderPanel: props.renderPanel ?? (id => slots.panel?.({ id })) })
  },
)

export type * from './types'






export const Schema = component<SchemaProps<VNodeChild>>(
  'KflSchema', ['config', 'data', 'actions', 'slots', 'appearance'],
  (props, slots) => {
    const values = shallowRef(new Map<string, FormValues>())
    const controls = shallowRef(new Map<string, unknown>())
    const id = useId()
    return () => renderSchema({
    element(tag, { children: text, ...attrs }, ...children) {
      if (tag === 'select' && Array.isArray(attrs.value)) {
        const selected = new Set(attrs.value as string[])
        delete attrs.value
        attrs.ref = (select: HTMLSelectElement | null) => {
          if (select) for (const option of select.options) option.selected = selected.has(option.value)
        }
      }
      if (attrs.onKeyDown) { attrs.onKeydown = attrs.onKeyDown; delete attrs.onKeyDown }
      return h(tag, attrs, typeof text === 'string' ? text : children)
    },
    component(name, attrs) {
      const components = { Table, Form, Overlay, Image, AsyncButton, Waterfall, Tabs, Transition }
      return h(components[name] as unknown as Component, attrs)
    },
  }, {
    ...props,
    slots: { ...props.slots, ...slots },
    }, {
      values: values.value, controls: controls.value, id,
      update: (key, value) => { values.value = new Map(values.value).set(key, value) },
      updateControl: (key, value) => { controls.value = new Map(controls.value).set(key, value) },
    })
  },
)
export type { SchemaActions, SchemaAppearance, SchemaData, SchemaNode, SchemaProps, SchemaSlotContext, SchemaSlots } from './schema'

import { joinClassNames } from '../../shared/view'
import { renderNative } from '../../shared/schema-registry'
import type { NativeNode } from '../../shared/schema-registry'
import type { FormValues } from '../../form'
import { isCoreSchemaNode, renderCoreSchema } from '../../shared/core-schema-registry'
import type { CoreSchemaNode } from '../../shared/core-schema-registry'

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

export type SchemaContent = string | SchemaNode | readonly SchemaNode[]

export type SchemaNode = NativeNode | CoreSchemaNode

export interface SchemaProps<N> {
  config: SchemaNode
  data?: SchemaData
  actions?: SchemaActions
  slots?: SchemaSlots<N>
  className?: string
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


export interface SchemaRenderContext<N> extends SchemaRenderer<N> {
  key: string
  attrs: { key: string }
  componentAttrs: { key: string; className?: string }
  data: SchemaData
  forms: SchemaFormState
  styled: (base: string) => string
  hasAction: (name: string) => boolean
  invoke: (name: string | undefined, context?: Omit<SchemaActionContext, 'node' | 'data'>) => unknown
  slot: (name: string | undefined) => ((context: SchemaSlotContext) => N) | undefined | ''
  lookup: (key: string | undefined) => unknown
  describe: (value: unknown) => string
  renderText: (text: string) => N
  render: (node: SchemaNode, key?: string) => N
  content: (value: SchemaContent | undefined, part?: string) => N | undefined
}

export function renderSchema<N>({ element, component }: SchemaRenderer<N>, {
  config, data = {}, actions = {}, slots = {}, className,
}: SchemaProps<N>, forms: SchemaFormState): N {
  const lookup = (key: string | undefined) =>
    key && Object.prototype.hasOwnProperty.call(data, key) ? data[key] : undefined
  const describe = (value: unknown) => value == null ? '' : String(value)
  const renderText = (text: string) => element('span', { class: 'kfl-dual-schema-text', children: text })

  function render(node: SchemaNode, key: string = node.key ?? node.type): N {
    const attrs = { key: node.key ?? key }
    const componentAttrs = { ...attrs, className: node.className }
    const styled = (base: string) => joinClassNames(base, node.className)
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

    if (isCoreSchemaNode(node)) {
      return renderCoreSchema(node, {
        element, component, data, forms, lookup, describe, renderText, render,
        key, attrs, componentAttrs, styled, hasAction, invoke, slot, content,
      })
    }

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
    return element('div', { ...attrs, id: node.anchorId, class: styled(node.type === 'affix' ? 'kfl-ui-native kfl-ui-affix-root' : 'kfl-ui-native'), style: node.type === 'affix' ? { '--kfl-affix-offset': (Number.isFinite(node.offset) ? node.offset : 0) + 'px' } : undefined, 'data-kfl-component': node.type }, rendered)
  }

  const root = render(config)
  return className ? element('div', { class: className }, root) : root
}

import { createElement, useEffect, useId, useRef, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { createViews } from './views'
import { renderSchema } from './schema'
import type { SchemaProps } from './schema'
import type { AsyncButtonProps, FormProps, FormValues, ImageProps, OverlayProps, TableProps, TabsProps, TransitionProps, WaterfallProps } from './types'

const views = createViews<ReactNode>({
  el(tag, props, ...children) {
    if (!props) return createElement(tag, null, ...children as ReactNode[])
    const { class: className, for: htmlFor, colspan: colSpan, tabindex: tabIndex, onFieldChange: onChange, ...attrs } = props
    return createElement(tag, { ...attrs, className, htmlFor, colSpan, tabIndex, onChange }, ...children as ReactNode[])
  },
  state<T>(initial: T): [() => T, (value: T) => void] {
    const [value, setValue] = useState<T>(() => initial)
    return [() => value, (next: T) => setValue(() => next)]
  },
  ref: useRef,
  id: useId,
  afterRender: useEffect,
  onDispose: callback => useEffect(() => callback, []),
})

export function Table<Row extends object>(props: TableProps<ReactNode, Row>) { return views.table()(props) }
export function Form(props: FormProps) { return views.form()(props) }
export function Overlay(props: OverlayProps<ReactNode>) { return views.overlay(() => props)() }
export function Image(props: ImageProps) { return views.image()(props) }
export function AsyncButton(props: AsyncButtonProps<ReactNode>) { return views.asyncButton()(props) }
export function Waterfall<Item>(props: WaterfallProps<ReactNode, Item>) { return views.waterfall<Item>()(props) }
export function Transition(props: TransitionProps<ReactNode>) { return views.transition(props) }
export function Tabs(props: TabsProps<ReactNode>) { return views.tabs(props.defaultActiveId)(props) }

export type * from './types'



export function Schema(props: SchemaProps<ReactNode>) {
  const [values, setValues] = useState(() => new Map<string, FormValues>())
  const [controls, setControls] = useState(() => new Map<string, unknown>())
  const id = useId()
  return renderSchema({
    element(tag, attrs, ...children) {
      const { class: className, for: htmlFor, tabindex: tabIndex, maxlength: maxLength, onInput, ...rest } = attrs
      return createElement(tag, { ...rest, className, htmlFor, tabIndex, maxLength, onChange: onInput ?? rest.onChange }, ...children)
    },
    component(name, attrs) {
      const components = { Table, Form, Overlay, Image, AsyncButton, Waterfall, Tabs, Transition }
      return createElement(components[name] as unknown as ComponentType<Record<string, unknown>>, attrs)
    },
  }, props, {
    values, controls, id,
    update: (key, value) => setValues(previous => new Map(previous).set(key, value)),
    updateControl: (key, value) => setControls(previous => new Map(previous).set(key, value)),
  })
}
export type { SchemaActions, SchemaAppearance, SchemaData, SchemaNode, SchemaProps, SchemaSlotContext, SchemaSlots } from './schema'

import { h, shallowRef, useId } from 'vue'
import type { Component, VNodeChild } from 'vue'
import { component } from '../../shared/vue'
import { renderSchema } from '../../schema'
import type { SchemaProps } from '../../schema'
import type { FormValues } from '../../form'
import { Table } from '../../table/vue'
import { Form } from '../../form/vue'
import { Overlay } from '../../overlay/vue'
import { Image } from '../../image/vue'
import { AsyncButton } from '../../async-button/vue'
import { Waterfall } from '../../waterfall/vue'
import { Transition } from '../../transition/vue'
import { Tabs } from '../../tabs/vue'

export const Schema = component<SchemaProps<VNodeChild>>(
  'KflSchema', ['config', 'data', 'actions', 'slots', 'className'],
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

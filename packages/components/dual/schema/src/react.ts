import { createElement, useId, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { renderSchema } from '../../schema'
import type { SchemaProps } from '../../schema'
import type { FormValues } from '../../form'
import { Table } from '../../table/react'
import { Form } from '../../form/react'
import { Overlay } from '../../overlay/react'
import { Image } from '../../image/react'
import { AsyncButton } from '../../async-button/react'
import { Waterfall } from '../../waterfall/react'
import { Transition } from '../../transition/react'
import { Tabs } from '../../tabs/react'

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

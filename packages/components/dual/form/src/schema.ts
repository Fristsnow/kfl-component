import type { SchemaRenderContext } from '../../schema'
import type { FormSchemaConfig } from './schema-types'
import type { FormValues } from './types'

export function renderFormSchema<N>(node: FormSchemaConfig, { component, componentAttrs, lookup, forms, key, invoke }: SchemaRenderContext<N>): N {
  return component('Form', {
  ...componentAttrs, fields: node.fields, values: lookup(node.valuesFrom) ?? forms.values.get(key) ?? node.values ?? {}, submitText: node.submitText,
  onValuesChange: (value: FormValues) => {
    if (!node.valuesFrom) forms.update(key, value)
    invoke(node.changeAction, { value })
  },
  onSubmit: (value: FormValues) => invoke(node.submitAction, { value }),
          })
}

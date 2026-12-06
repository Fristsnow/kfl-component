import { component, vueView } from '../shared/vue'
import { createFormView } from './index'
import type { FormProps } from './index'

export const Form = component<FormProps>(
  'KflForm', ['className', 'fields', 'values', 'onValuesChange', 'onSubmit', 'submitText'],
  props => { const render = createFormView(vueView); return () => render(props) },
)

import { reactView } from '../shared/react'
import { createFormView } from './index'
import type { FormProps } from './index'

export function Form(props: FormProps) { return createFormView(reactView)(props) }

import type { ReactNode } from 'react'
import { reactView } from '../shared/react'
import { createAsyncButtonView } from './index'
import type { AsyncButtonProps } from './index'

export function AsyncButton(props: AsyncButtonProps<ReactNode>) { return createAsyncButtonView(reactView)(props) }

import type { ReactNode } from 'react'
import { reactView } from '../shared/react'
import { createTableView } from './index'
import type { TableProps } from './index'

export function Table<Row extends object>(props: TableProps<ReactNode, Row>) { return createTableView(reactView)(props) }

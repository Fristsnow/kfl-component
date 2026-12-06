import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type PopconfirmConfig = NativeSchemaNodeBase<'popconfirm'> & { label: string; title: string; content?: SchemaContent; confirmText?: string; cancelText?: string; action: string }

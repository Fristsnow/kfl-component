import { defineConfig } from 'tsup'

export default defineConfig({
  entry: { vue: 'packages/components/dual/vue.ts', react: 'packages/components/dual/react.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  tsconfig: 'tsconfig.components.json',
  clean: true,
  external: ['vue', 'react'],
  outExtension: ({ format }) => ({ js: format === 'esm' ? '.mjs' : '.js' }),
})

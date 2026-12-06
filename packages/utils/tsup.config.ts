import {defineConfig} from 'tsup'

export default defineConfig({
    entry: ['index.ts', 'autoRouter.ts', 'router.ts', 'react-router.ts', 'create.ts', 'with-install.ts'],
    format: ['cjs', 'esm'],
    dts: true,
    clean: true,
    external: ['vue', 'vue-router', 'react', 'react-router-dom'],
    outDir: 'dist',
    splitting: false
})

import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  rollup: {
    emitCJS: true,
  },
  entries: [{ input: './lib/index.js', name: 'index' }],
})

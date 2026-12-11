const hashSum = require('hash-sum')
const extractBodyPlugin = require('./svgo-plugins/extractBodyPlugin')
const moveDefsToEndPlugin = require('./svgo-plugins/moveDefsToEnd')

module.exports = {
  plugins: [
    {
      name: 'preset-default',
      params: {
        // inlineStyles moves class rules into style attributes and drops any
        // rule it can't inline, such as the prefers-reduced-motion block that
        // stops the status icon animations.
        overrides: { inlineStyles: false },
      },
    },
    {
      name: 'prefixIds',
      params: {
        prefixClassNames: false,
        delim: '',
        prefix: (el, ctx) => {
          return `cy-svg-${hashSum(ctx.path)}`
        },
      },
    },
    moveDefsToEndPlugin,
    extractBodyPlugin,
  ],
}

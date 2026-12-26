// @ts-check

/**
 * Generates the icon modules in `src/` from the SVG files
 */
import { promises as fs } from 'fs'
import buildAnimatedIcons from './build-animated-icons.mjs'
import getIcons from './generate-icons-content.mjs'
import buildLogoIcons from './build-logo-icons.mjs'

Promise.all([
  getIcons().then(({ props, data }) =>
    Promise.all([
      fs.writeFile('./src/iconProps.ts', props),
      fs.writeFile('./src/iconsData.ts', data),
    ]),
  ),
  buildAnimatedIcons().then((animatedIcons) =>
    fs.writeFile('./src/animated-icons.ts', animatedIcons),
  ),
  buildLogoIcons().then((logoIcons) =>
    fs.writeFile('./src/logos.ts', logoIcons),
  ),
]).then(() => console.log('Icons generated'))

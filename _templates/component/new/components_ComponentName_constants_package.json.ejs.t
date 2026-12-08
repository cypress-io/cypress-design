---
to: components/<%= h.inflection.camelize(name, false) %>/constants/package.json
---
{
  "name": "@cypress-design/constants-<%= name.toLowerCase() %>",
  "version": "0.0.1",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/cypress-io/cypress-design.git",
    "directory": "components/<%= h.inflection.camelize(name, false) %>/constants"
  },
  "files": [
    "dist",
    "src",
    "CHANGELOG.md"
  ],
  "main": "dist/index.umd.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.es.mjs",
      "require": "./dist/index.umd.js",
      "types": "./dist/index.d.ts"
    },
    "./tailwind": {
      "import": "./dist/tailwind-plugin.es.mjs"
    }
  },
  "scripts": {
    "build": "rollup -c ./rollup.config.mjs"
  },
  "license": "MIT"
}
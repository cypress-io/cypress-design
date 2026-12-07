---
to: components/<%= h.inflection.camelize(name, false) %>/vue/package.json
---
{
  "name": "@cypress-design/vue-<%= name.toLowerCase() %>",
  "version": "0.0.1",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/cypress-io/cypress-design.git",
    "directory": "components/<%= h.inflection.camelize(name, false) %>/vue"
  },
  "files": [
    "*"
  ],
  "typings": "./dist/index.d.ts",
  "module": "./dist/index.es.mjs",
  "main": "./dist/index.umd.js",
  "exports": {
    ".": {
      "import": "./dist/index.es.mjs",
      "require": "./dist/index.umd.js",
      "types": "./dist/index.d.ts"
    }
  },
  "scripts": {
    "build": "yarn build:module && yarn build:types",
    "build:module": "yarn exec vite build",
    "build:types": "yarn exec vue-tsc --project ./tsconfig.build.json"
  },
  "devDependencies": {
    "@cypress-design/constants-<%= name.toLowerCase() %>": "*",
    "@cypress-design/rollup-plugin-tailwind-keep": "*"
  },
  "license": "MIT"
}
---
to: components/<%= h.inflection.camelize(name, false) %>/react/package.json
---
{
  "name": "@cypress-design/react-<%= name.toLowerCase() %>",
  "version": "0.0.1",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/cypress-io/cypress-design.git",
    "directory": "components/<%= h.inflection.camelize(name, false) %>/react"
  },
  "files": [
    "dist",
    "ReadMe.md",
    "CHANGELOG.md"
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
    "build:module": "rollup -c ./rollup.config.mjs",
    "build:types": "tsc --project ./tsconfig.build.json"
  },
  "dependencies": {
    "clsx": "*"
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0"
  },
  "devDependencies": {
    "@cypress-design/constants-<%= name.toLowerCase() %>": "*",
    "@cypress-design/rollup-plugin-tailwind-keep": "*"
  },
  "license": "MIT"
}
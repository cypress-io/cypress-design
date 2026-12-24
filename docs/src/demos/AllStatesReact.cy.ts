/// <reference types="cypress" />
import * as React from 'react'
import { mount } from 'cypress/react'
import Alert from './Alert/AllStates'
import DocMenu from './DocMenu/AllStates'
import Logo from './Logo/AllStates'
import Menu from './Menu/AllStates'
import ProgressBar from './ProgressBar/AllStates'
import RunResults from './RunResults/AllStates'
import Select from './Select/AllStates'
import SpecResults from './SpecResults/AllStates'
import TestResult from './TestResult/AllStates'

// Galleries of the components that ship React only. See AllStatesVue.cy.ts
// for why the galleries are snapshotted.
const galleries: Record<string, React.ComponentType> = {
  Alert,
  DocMenu,
  Logo,
  Menu,
  ProgressBar,
  RunResults,
  Select,
  SpecResults,
  TestResult,
}

// The TestResult gallery scrolls inside a fixed-height box on the docs page;
// let it grow so the snapshot shows every row, not just the first few.
const unclipped: Record<string, string> = {
  TestResult: '.max-h-96',
}

describe('All states galleries (React)', { viewportWidth: 1280 }, () => {
  Object.entries(galleries).forEach(([name, gallery]) => {
    it(name, () => {
      mount(React.createElement(gallery))
      cy.get('[data-cy-root]').children().should('have.length.above', 0)
      const selector = unclipped[name]
      // Fail if the gallery's classes change, rather than snapshot it clipped
      if (selector) cy.get(selector).should('exist')
      cy.percySnapshot(`${name} all states - react`, {
        percyCSS: selector && `${selector} { max-height: none !important; }`,
      })
    })
  })
})

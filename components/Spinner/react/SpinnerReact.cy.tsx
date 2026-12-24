/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import { Spinner } from './Spinner'

describe('Spinner', () => {
  it('renders', () => {
    mount(<Spinner />)
    cy.get('svg').should('be.visible')
    cy.percySnapshot()
  })

  it('renders dark', () => {
    mount(
      <div className="bg-gray-1000 p-6">
        <Spinner variant="dark" />
      </div>,
    )
    cy.get('svg').should('be.visible')
    cy.percySnapshot()
  })

  it('renders "Loading" as visually hidden text in a status region by default', () => {
    mount(<Spinner />)
    cy.get('[role="status"]')
      .should('have.length', 1)
      .and('have.text', 'Loading')
      .and('have.class', 'sr-only')
    cy.get('svg').should('have.attr', 'aria-hidden', 'true')
  })

  it('mounts the status region empty, then adds the label after 100ms', () => {
    cy.clock()
    mount(<Spinner />)
    cy.get('[role="status"]').should('have.text', '')
    cy.tick(99)
    cy.get('[role="status"]').should('have.text', '')
    cy.tick(1)
    cy.get('[role="status"]').should('have.text', 'Loading')
  })

  it('clears the pending label when unmounted before it is added', () => {
    function Toggle() {
      const [shown, setShown] = React.useState(true)
      return (
        <>
          <button onClick={() => setShown(false)}>Hide</button>
          {shown ? <Spinner /> : null}
        </>
      )
    }
    cy.clock()
    mount(<Toggle />)
    cy.window().then((win) => cy.spy(win, 'clearTimeout').as('clearTimeout'))
    cy.contains('button', 'Hide').click()
    cy.get('[role="status"]').should('not.exist')
    cy.get('@clearTimeout').should('have.been.calledOnce')
  })

  it('mounts the status region empty again when a label appears later', () => {
    function Toggle() {
      const [busy, setBusy] = React.useState(false)
      return (
        <>
          <button onClick={() => setBusy(true)}>Start</button>
          <Spinner label={busy ? 'Loading runs' : null} />
        </>
      )
    }
    cy.clock()
    mount(<Toggle />)
    cy.tick(100)
    cy.contains('button', 'Start').click()
    cy.get('[role="status"]').should('have.text', '')
    cy.tick(100)
    cy.get('[role="status"]').should('have.text', 'Loading runs')
  })

  it('mounts the status region empty when a removed label returns', () => {
    function Toggle() {
      const [label, setLabel] = React.useState<string | null>('Loading runs')
      return (
        <>
          <button onClick={() => setLabel(null)}>Clear</button>
          <button onClick={() => setLabel('Loading runs')}>Restore</button>
          <Spinner label={label} />
        </>
      )
    }
    cy.clock()
    mount(<Toggle />)
    cy.tick(100)
    cy.get('[role="status"]').should('have.text', 'Loading runs')
    cy.contains('button', 'Clear').click()
    cy.get('[role="status"]').should('not.exist')
    cy.contains('button', 'Restore').click()
    cy.get('[role="status"]').should('have.text', '')
    cy.tick(100)
    cy.get('[role="status"]').should('have.text', 'Loading runs')
  })

  it('keeps the same mask id when the label is added', () => {
    cy.clock()
    mount(<Spinner />)
    cy.get('mask')
      .invoke('attr', 'id')
      .then((id) => {
        cy.tick(100)
        cy.get('[role="status"]').should('have.text', 'Loading')
        cy.get('mask').should('have.attr', 'id', id)
        cy.get('circle').should('have.attr', 'mask', `url(#${id})`)
      })
  })

  it('renders a custom label in the status region instead of "Loading"', () => {
    mount(<Spinner label="Fetching runs" />)
    cy.get('[role="status"]')
      .should('have.length', 1)
      .and('have.text', 'Fetching runs')
    cy.contains('Loading').should('not.exist')
  })

  it('renders only the aria-hidden SVG when label is null', () => {
    mount(
      <div data-cy="wrapper">
        <Spinner label={null} />
      </div>,
    )
    cy.get('[role="status"]').should('not.exist')
    cy.get('[data-cy="wrapper"]')
      .children()
      .should('have.length', 1)
      .first()
      .should('match', 'svg[aria-hidden="true"]')
  })

  it('keeps the SVG at 48×48 with the label', () => {
    mount(
      <div data-cy="wrapper" className="inline-flex">
        <Spinner />
      </div>,
    )
    cy.get('svg').invoke('outerWidth').should('eq', 48)
    cy.get('svg').invoke('outerHeight').should('eq', 48)
    cy.get('[data-cy="wrapper"]').invoke('outerWidth').should('eq', 48)
    cy.get('[data-cy="wrapper"]').invoke('outerHeight').should('eq', 48)
  })
})

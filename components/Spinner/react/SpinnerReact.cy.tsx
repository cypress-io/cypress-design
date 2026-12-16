/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import { renderToStaticMarkup } from 'react-dom/server'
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

  it('mounts the status region empty, then adds the label', () => {
    const html = renderToStaticMarkup(<Spinner />)
    expect(html).to.include('<span role="status" class="sr-only"></span>')
    mount(<Spinner />)
    cy.get('[role="status"]').should('have.text', 'Loading')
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

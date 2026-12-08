/// <reference types="cypress" />

import * as React from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { mount } from 'cypress/react'
import { Spinner } from './Spinner'

function maskId($svg: JQuery<HTMLElement>) {
  return $svg.find('mask').attr('id')
}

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

  it('keeps its mask id across re-renders and every reference resolves', () => {
    mount(<Spinner />).then(({ rerender }) => {
      cy.get('svg').then(($svg) => {
        const id = maskId($svg)
        expect(id).to.be.a('string').and.not.be.empty
        rerender(<Spinner variant="dark" />)
        cy.get('svg').should(($next) => {
          expect(maskId($next)).to.equal(id)
        })
      })
    })

    cy.get('svg [mask]').should('have.length', 2)
    cy.get('svg [mask]').each(($el) => {
      const match = /^url\(#(.+)\)$/.exec($el.attr('mask') ?? '')
      expect(match, 'mask is a url(#id) reference').to.not.equal(null)
      const id = match![1]
      expect(document.getElementById(id), `#${id} exists`).to.match('mask')
      // A bare useId value contains colons, which break `#id` CSS selectors
      expect(() => document.querySelector(`#${id}`)).not.to.throw()
    })
  })

  it('gives each instance its own mask id', () => {
    mount(
      <div>
        <Spinner />
        <Spinner variant="dark" />
      </div>,
    )
    cy.get('mask').then(($masks) => {
      expect($masks).to.have.length(2)
      expect($masks[0].id).not.to.equal($masks[1].id)
    })
  })

  it('hydrates server markup and keeps the server ids', () => {
    let hydrated = false
    function Hydrated() {
      React.useEffect(() => {
        hydrated = true
      }, [])
      return null
    }
    const app = (first: 'light' | 'dark') => (
      <div>
        <Spinner variant={first} />
        <Spinner variant="dark" />
        <Hydrated />
      </div>
    )
    const maskIds = (el: HTMLElement) =>
      Array.from(el.querySelectorAll('mask'), (m) => m.id)

    mount(<div data-cy="ssr-root" />)
    cy.get('[data-cy=ssr-root]').then(($root) => {
      const container = $root[0]
      container.innerHTML = renderToString(app('light'))
      const serverIds = maskIds(container)
      const recoverableErrors: unknown[] = []
      const root = hydrateRoot(container, app('light'), {
        onRecoverableError: (err) => recoverableErrors.push(err),
      })
      cy.wrap(null).should(() => expect(hydrated).to.equal(true))
      // React logs an attribute mismatch once per page and leaves the server
      // value in the DOM, so push an update: any client id that differs from
      // the server's gets written then.
      cy.then(() => root.render(app('dark')))
      cy.get('[data-cy=ssr-root] svg > path')
        .first()
        .should('have.class', 'fill-gray-700')
      cy.then(() => {
        expect(recoverableErrors).to.deep.equal([])
        expect(maskIds(container)).to.deep.equal(serverIds)
        root.unmount()
      })
    })
  })
})

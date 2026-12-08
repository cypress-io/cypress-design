/// <reference types="cypress" />

import * as React from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { mount } from 'cypress/react'
import { Spinner } from './Spinner'

// React DOM keeps the props it last rendered on each node. Right after
// hydration they hold the client's values while the attributes still hold the
// server's: React logs an attribute mismatch only once per page and never
// patches it, so comparing the two is the reliable way to catch one.
function clientProps(el: Element): Record<string, unknown> {
  const key = Object.keys(el).find((k) => k.startsWith('__reactProps$'))
  expect(key, 'React props on the hydrated node').to.be.a('string')
  return (el as unknown as Record<string, Record<string, unknown>>)[key!]
}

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

  it('hydrates with client ids that match the server markup', () => {
    let hydrated = false
    function Hydrated() {
      React.useEffect(() => {
        hydrated = true
      }, [])
      return null
    }
    const app = (
      <div>
        <Spinner />
        <Spinner variant="dark" />
        <Hydrated />
      </div>
    )

    mount(<div data-cy="ssr-root" />)
    cy.get('[data-cy=ssr-root]').then(($root) => {
      const container = $root[0]
      container.innerHTML = renderToString(app)
      const recoverableErrors: unknown[] = []
      const root = hydrateRoot(container, app, {
        onRecoverableError: (err) => recoverableErrors.push(err),
      })
      cy.wrap(null).should(() => expect(hydrated).to.equal(true))
      cy.then(() => {
        expect(recoverableErrors).to.deep.equal([])
        const masks = container.querySelectorAll('mask')
        const refs = container.querySelectorAll('[mask]')
        expect(masks).to.have.length(2)
        expect(refs).to.have.length(4)
        masks.forEach((el) => {
          expect(clientProps(el).id, 'client mask id').to.equal(el.id)
        })
        refs.forEach((el) => {
          expect(clientProps(el).mask, 'client mask reference').to.equal(
            el.getAttribute('mask'),
          )
        })
        root.unmount()
      })
    })
  })
})

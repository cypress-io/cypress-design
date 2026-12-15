/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import StatusIcon from './StatusIcon'
import OutlineStatusIcon from './_OutlineStatusIcon'
import { Story as StatusIconStory } from './StatusIcon.rootstory'

describe('StatusIcon', () => {
  it('defaults to a variant that exists if the one provided does not exist', () => {
    mount(
      <div>
        <StatusIcon
          key="simple"
          variant="simple"
          size="16"
          status="placeholder"
        />
        <StatusIcon
          key="solid"
          variant="solid"
          size="16"
          status="placeholder"
        />
      </div>,
    )

    cy.get('svg').first().invoke('html').as('firstIcon')
    cy.get('svg').last().invoke('html').as('secondIcon')
    cy.then(function () {
      expect(this.firstIcon).to.eq(this.secondIcon)
    })
  })

  it('displays a placeholder icon if no status is passed', () => {
    mount(
      <div>
        <StatusIcon key="simple" variant="simple" size="16" />
        <StatusIcon
          key="solid"
          variant="solid"
          size="16"
          status="placeholder"
        />
      </div>,
    )

    cy.get('svg').first().invoke('html').as('firstIcon')
    cy.get('svg').last().invoke('html').as('secondIcon')
    cy.then(function () {
      expect(this.firstIcon).to.eq(this.secondIcon)
    })
  })

  it('displays a placeholder icon if null status is passed', () => {
    mount(
      <div>
        <StatusIcon key="simple-1" variant="simple" size="16" status={null} />
        <StatusIcon
          key="simple-2"
          variant="simple"
          size="16"
          status="placeholder"
        />
      </div>,
    )

    cy.get('svg').first().invoke('html').as('firstIcon')
    cy.get('svg').last().invoke('html').as('secondIcon')
    cy.then(function () {
      expect(this.firstIcon).to.eq(this.secondIcon)
    })
  })

  it('renders', () => {
    mount(<StatusIconStory />)
    cy.percySnapshot()
  })

  describe('animation', () => {
    const animatedIcons = [
      { status: 'running', variant: 'outline', size: '24' },
      { status: 'failing', variant: 'outline', size: '16' },
      { status: 'running', variant: 'simple', size: '8' },
      { status: 'running', variant: 'simple', size: '4' },
    ] as const

    const setReducedMotion = (value: 'reduce' | '') =>
      Cypress.automation('remote:debugger:protocol', {
        command: 'Emulation.setEmulatedMedia',
        params: { features: [{ name: 'prefers-reduced-motion', value }] },
      })

    afterEach(() => {
      cy.wrap(setReducedMotion(''))
    })

    animatedIcons.forEach(({ status, variant, size }) => {
      it(`animates ${status} ${variant} at ${size} with CSS, not SMIL`, () => {
        mount(<StatusIcon status={status} variant={variant} size={size} />)
        cy.get('svg animate').should('not.exist')
        cy.document().should((doc) => {
          expect(doc.getAnimations()).to.have.length(1)
          expect(doc.getAnimations()[0].playState).to.eq('running')
        })
      })

      it(`stops ${status} ${variant} at ${size} under prefers-reduced-motion`, () => {
        cy.wrap(setReducedMotion('reduce'))
        mount(<StatusIcon status={status} variant={variant} size={size} />)
        cy.get('svg').should('exist')
        cy.document().should((doc) => {
          expect(doc.getAnimations()).to.have.length(0)
        })
      })
    })

    it('starts and stops when prefers-reduced-motion changes, without remounting', () => {
      mount(<StatusIcon status="running" variant="outline" size="16" />)
      cy.get('svg').then(($svg) => {
        cy.document().should((doc) => {
          expect(doc.getAnimations()).to.have.length(1)
        })
        cy.then(() => setReducedMotion('reduce'))
        cy.document().should((doc) => {
          expect(doc.getAnimations()).to.have.length(0)
        })
        cy.then(() => setReducedMotion(''))
        cy.document().should((doc) => {
          expect(doc.getAnimations()).to.have.length(1)
        })
        cy.get('svg').should(($current) => {
          expect($current[0]).to.eq($svg[0])
        })
      })
    })

    it('renders no <style> in the icon markup', () => {
      mount(
        <div>
          {animatedIcons.map(({ status, variant, size }) => (
            <StatusIcon
              key={`${status}-${variant}-${size}`}
              status={status}
              variant={variant}
              size={size}
            />
          ))}
        </div>,
      )
      cy.get('svg').should('have.length', animatedIcons.length)
      cy.get('svg style').should('not.exist')
    })

    // Icon color classes target direct children of the <svg>, so the
    // animated element has to stay one to pick up the status color.
    it('colors the spinning arc with the status color', () => {
      mount(<StatusIcon status="running" variant="outline" size="16" />)
      cy.get('svg').then(($svg) => {
        const arc = $svg[0].querySelector('.cy-icon-spin')
        expect(arc?.parentElement).to.eq($svg[0])
        expect(getComputedStyle(arc as Element).stroke).not.to.eq(
          getComputedStyle($svg[0]).color,
        )
      })
    })
  })

  // React 19 passes `ref` as an ordinary prop. React 18 strips it, so these
  // call the variant component with `ref` in its props the way React 19 would.
  describe('ref passed as a prop', () => {
    const renderWithRefProp = (
      status: 'running' | 'passed',
      ref: React.Ref<SVGSVGElement>,
    ) => {
      const Wrapper = () =>
        OutlineStatusIcon({
          status,
          size: '16',
          ref,
        } as React.ComponentProps<typeof OutlineStatusIcon>)
      mount(<Wrapper />)
    }

    it('keeps the caller ref on an animated icon, and still animates', () => {
      const ref = React.createRef<SVGSVGElement>()
      renderWithRefProp('running', ref)
      cy.get('svg').should(($svg) => {
        expect(ref.current).to.eq($svg[0])
        expect($svg[0].getAnimations({ subtree: true })).to.have.length(1)
      })
    })

    it('keeps the caller ref on a static icon', () => {
      const ref = React.createRef<SVGSVGElement>()
      renderWithRefProp('passed', ref)
      cy.get('svg').should(($svg) => {
        expect(ref.current).to.eq($svg[0])
      })
    })
  })
})

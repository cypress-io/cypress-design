/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import AccordionStory from './Accordion.rootstory'
import assertions from '../assertions'
import Accordion from './Accordion'
import { IconActionQuestionMarkCircle } from '@cypress-design/react-icon'

describe('Accordion', () => {
  function mountStory(options: Parameters<typeof AccordionStory>[0] = {}) {
    mount(<AccordionStory {...options} />)
  }

  assertions(mountStory)

  it('can be passed an icon as a prop', () => {
    mount(
      <Accordion title="hi" icon={IconActionQuestionMarkCircle}></Accordion>,
    ).get('summary svg')
  })

  it('can be passed an icon as an element', () => {
    mount(
      <Accordion
        title="hi"
        iconEl={
          <IconActionQuestionMarkCircle
            data-cy="icon-element"
            strokeColor="red-600"
            fillColor="red-50"
          />
        }
      ></Accordion>,
    ).get('[data-cy=icon-element]')
  })

  it('when passed both icon and iconEl, iconEl overrides icon', () => {
    mount(
      <Accordion
        title="hi"
        icon={IconActionQuestionMarkCircle}
        iconEl={
          <IconActionQuestionMarkCircle
            data-cy="icon-element"
            strokeColor="red-600"
            fillColor="red-50"
          />
        }
      ></Accordion>,
    ).get('[data-cy=icon-element]')

    cy.get('summary').find('svg').should('have.length', 2)
  })

  it('adds a className from summaryAttributes to the summary classes', () => {
    mount(
      <Accordion
        title="hi"
        headingClassName="bg-gray-50"
        summaryAttributes={{ className: 'extra-class' }}
      >
        Content
      </Accordion>,
    )

    cy.get('summary')
      .should('have.class', 'extra-class')
      .and('have.class', 'bg-gray-50')
      .and('have.class', 'card')
  })

  describe('lazy', () => {
    it('renders the body only after the first open and keeps it mounted', () => {
      const onToggle = cy.stub().as('onToggle')
      mount(
        <Accordion
          title="hi"
          lazy
          onToggle={onToggle}
          summaryAttributes={{ 'data-cy': 'lazy-header' }}
        >
          <div data-cy="lazy-body">Content</div>
        </Accordion>,
      )

      cy.get('[data-cy=lazy-body]').should('not.exist')

      cy.get('[data-cy=lazy-header]').realClick()
      cy.get('details').should('have.attr', 'open')
      cy.get('[data-cy=lazy-body]').should('be.visible')
      cy.get('@onToggle').should('have.been.calledOnceWith', true)

      cy.get('[data-cy=lazy-header]').realClick()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('@onToggle').should('have.been.calledWith', false)
      cy.get('[data-cy=lazy-body]').should('exist')
    })

    it('does not remount the body when it closes and reopens', () => {
      const onMount = cy.stub().as('onMount')
      function Body() {
        React.useEffect(() => {
          onMount()
        }, [])
        return <div data-cy="lazy-body">Content</div>
      }
      mount(
        <Accordion title="hi" lazy>
          <Body />
        </Accordion>,
      )

      cy.get('details summary').realClick()
      cy.get('[data-cy=lazy-body]').should('be.visible')
      cy.get('details summary').realClick()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('details summary').realClick()
      cy.get('[data-cy=lazy-body]').should('be.visible')
      cy.get('@onMount').should('have.been.calledOnce')
    })

    it('renders the body right away when open starts true', () => {
      mount(
        <Accordion title="hi" lazy open>
          <div data-cy="lazy-body">Content</div>
        </Accordion>,
      )

      cy.get('[data-cy=lazy-body]').should('be.visible')
    })

    it('renders the body when the open prop changes to true', () => {
      function Controlled() {
        const [open, setOpen] = React.useState(false)
        return (
          <>
            <button data-cy="open" onClick={() => setOpen(true)}>
              Open
            </button>
            <button data-cy="close" onClick={() => setOpen(false)}>
              Close
            </button>
            <Accordion title="hi" lazy open={open} fullWidthContent>
              <div data-cy="lazy-body">Content</div>
            </Accordion>
          </>
        )
      }
      mount(<Controlled />)

      cy.get('[data-cy=lazy-body]').should('not.exist')
      cy.get('[data-cy=open]').click()
      cy.get('[data-cy=lazy-body]').should('be.visible')
      cy.get('[data-cy=close]').click()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('[data-cy=lazy-body]').should('exist')
    })

    it('stays closed and empty when onClickSummary cancels the toggle', () => {
      mount(
        <Accordion title="hi" lazy onClickSummary={() => false}>
          <div data-cy="lazy-body">Content</div>
        </Accordion>,
      )

      cy.get('details summary').realClick()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('[data-cy=lazy-body]').should('not.exist')
    })

    it('renders the closed body without lazy', () => {
      mount(
        <Accordion title="hi">
          <div data-cy="eager-body">Content</div>
        </Accordion>,
      )

      cy.get('details').should('not.have.attr', 'open')
      cy.get('[data-cy=eager-body]').should('exist')
    })
  })

  // Checked by the type-check, not at runtime: these values would crash or
  // silently do nothing on the summary.
  it('keeps content and click props out of summaryAttributes', () => {
    type SummaryAttributes = React.ComponentProps<
      typeof Accordion
    >['summaryAttributes']
    // @ts-expect-error header clicks go through onClickSummary
    const withClick: SummaryAttributes = { onClick: () => {} }
    const withHtml: SummaryAttributes = {
      // @ts-expect-error the summary always renders its own content
      dangerouslySetInnerHTML: { __html: 'x' },
    }
    const valid: SummaryAttributes = {
      'data-cy': 'collapsible-header',
      'aria-label': 'Toggle details',
      className: 'extra-class',
    }
    expect([withClick, withHtml, valid]).to.have.length(3)
  })
})

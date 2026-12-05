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

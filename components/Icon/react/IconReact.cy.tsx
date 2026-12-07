import * as React from 'react'
import { mount } from 'cypress/react'
import assertions from '../assertions'
import Icon, {
  IconBrowserWebkit,
  IconDotGrommet,
  IconDotSolid,
  IconObjectBookCode,
  IconDocumentBlank,
  IconStatusSeverityLow,
  IconStatusSeverityMedium,
  IconStatusSeverityHigh,
  IconStatusDownloadDone,
  IconStatusDownloadPending,
  IconTechnologyLogoNextjs,
  IconTechnologyLogoVite,
  IconTechnologyNoInternet,
} from './index'

describe('Icon', { viewportWidth: 80, viewportHeight: 80 }, () => {
  it('renders correctly', { viewportWidth: 500, viewportHeight: 500 }, () => {
    mount(
      <ul className="m-4">
        <li className="mb-3 flex items-center px-2">
          fillColor="red-100" -{' '}
          <IconObjectBookCode
            fillColor="red-100"
            className="ml-2"
            strokeColor="red-500"
            secondaryFillColor="indigo-100"
            secondaryStrokeColor="indigo-600"
          />
        </li>
        <li className="mb-3 flex items-center bg-magenta-100 px-2">
          fillColor="transparent" -{' '}
          <Icon
            name="arrow-outline-down"
            strokeColor="magenta-500"
            fillColor="transparent"
            className="ml-2"
          />
        </li>
        <li className="flex items-center px-2">
          strokeColor="current" -{' '}
          <button className="m-2 flex items-center gap-2 rounded bg-jade-600 px-2 py-1 text-white hover:bg-jade-800">
            <Icon name="action-add-large" strokeColor="current" />
            Add a new icon
          </button>
        </li>
      </ul>,
    )
  })

  assertions(({ class: className, ...props }) => {
    if (props.name) {
      return mount(<Icon className={className} {...props} />)
    }
    mount(<IconDocumentBlank className={className} {...props} />)
  })

  it('renders multiple times an icon with defs', () => {
    mount(
      <div className="p-2">
        <IconBrowserWebkit className="hidden h-16 w-16" />
        <IconBrowserWebkit className="h-16 w-16" />
      </div>,
    )
  })

  it('renders a title element when passed an alt prop', () => {
    mount(
      <IconBrowserWebkit className="h-16 w-16" alt="This is a <b>title</b>" />,
    )

    cy.get('svg title').should('have.text', 'This is a <b>title</b>')
  })

  it('renders class passed only once', () => {
    mount(<IconBrowserWebkit className="h-16 w-16" />)

    cy.get('svg[width="16"]').should('have.attr', 'class', 'h-16 w-16')
  })

  it('renders the severity icons with every color channel', () => {
    const colors = {
      strokeColor: 'red-600',
      fillColor: 'red-400',
      secondaryStrokeColor: 'gray-100',
    } as const
    mount(
      <div data-cy="severity" className="flex gap-2 p-2">
        <IconStatusSeverityLow {...colors} />
        <IconStatusSeverityMedium {...colors} />
        <IconStatusSeverityHigh {...colors} />
      </div>,
    )

    cy.get('[data-cy="severity"] > svg')
      .should('have.length', 3)
      .each(($svg) => {
        cy.wrap($svg)
          .should('have.class', 'icon-dark-red-600')
          .and('have.class', 'icon-light-red-400')
          .and('have.class', 'icon-dark-secondary-gray-100')
      })
  })

  it('renders the app status icons at their only size', () => {
    mount(
      <div data-cy="app-icons" className="flex items-center gap-2 p-2">
        <IconDotSolid strokeColor="gray-200" />
        <IconDotGrommet strokeColor="jade-400" fillColor="jade-100" />
        <IconStatusDownloadPending strokeColor="gray-200" fillColor="gray-50" />
        <IconStatusDownloadDone strokeColor="jade-500" fillColor="jade-100" />
      </div>,
    )

    cy.get('[data-cy="app-icons"] > svg').then(($svgs) => {
      expect($svgs.toArray().map((svg) => svg.getAttribute('width'))).to.eql([
        '4',
        '16',
        '24',
        '24',
      ])
    })
    cy.get('[data-cy="app-icons"] > svg')
      .eq(0)
      .should('have.attr', 'class', 'icon-dark-gray-200')
    cy.get('[data-cy="app-icons"] > svg')
      .eq(1)
      .should('have.class', 'icon-dark-jade-400')
      .and('have.class', 'icon-light-jade-100')
    cy.get('[data-cy="app-icons"] > svg')
      .eq(2)
      .should('have.class', 'icon-dark-gray-200')
      .and('have.class', 'icon-light-gray-50')
    cy.get('[data-cy="app-icons"] > svg')
      .eq(3)
      .should('have.class', 'icon-dark-jade-500')
      .and('have.class', 'icon-light-jade-100')
  })

  it('renders technology-no-internet with every color channel', () => {
    mount(
      <IconTechnologyNoInternet
        data-cy="no-internet"
        strokeColor="gray-500"
        fillColor="gray-100"
        secondaryStrokeColor="red-500"
        secondaryFillColor="red-300"
      />,
    )

    cy.get('[data-cy="no-internet"]')
      .should('have.attr', 'width', '48')
      .and('have.class', 'icon-dark-gray-500')
      .and('have.class', 'icon-light-gray-100')
      .and('have.class', 'icon-dark-secondary-red-500')
      .and('have.class', 'icon-light-secondary-red-300')
  })

  it('renders technology logos', { viewportWidth: 200 }, () => {
    mount(
      <div className="flex gap-2 bg-gray-1000 p-2">
        <IconTechnologyLogoNextjs strokeColor="white" className="h-16 w-16" />
        <IconTechnologyLogoVite className="hidden h-16 w-16" />
        <IconTechnologyLogoVite className="h-16 w-16" />
      </div>,
    )

    cy.get('svg').first().should('have.class', 'icon-dark-white')
    cy.get('linearGradient').should('have.length.at.least', 2)
  })
})

import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { mount } from 'cypress/react'
import assertions from '../assertions'
import Icon, {
  IconBrowserWebkit,
  IconObjectBookCode,
  IconStatusRunningOutline,
  IconStatusPassedSimple,
  IconDocumentBlank,
  IconStatusSeverityLow,
  IconStatusSeverityMedium,
  IconStatusSeverityHigh,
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

  describe('animated icons', () => {
    // Counts the animation stylesheets in a root, adopted or <style>
    const countAnimationSheets = (root: Document | ShadowRoot) =>
      [...root.adoptedStyleSheets, ...Array.from(root.styleSheets)].filter(
        (sheet) =>
          Array.from(sheet.cssRules).some((rule) =>
            rule.cssText.includes('cy-icon-spin'),
          ),
      ).length

    it('adds one stylesheet to the document for any number of icons, and keeps it', () => {
      const ICON_COUNT = 50
      const Icons = ({ count }: { count: number }) => (
        <div className="flex flex-wrap" data-testid="icons">
          {Array.from({ length: count }, (_, i) => (
            <IconStatusRunningOutline key={i} size={i % 2 ? '16' : '24'} />
          ))}
        </div>
      )
      cy.document().then((doc) => {
        const styleElementsBefore = doc.querySelectorAll('style').length
        mount(<Icons count={ICON_COUNT} />).then(({ rerender }) => {
          cy.get('[data-testid="icons"] svg').should('have.length', ICON_COUNT)
          cy.get('[data-testid="icons"] svg style').should('not.exist')
          cy.then(() => {
            expect(countAnimationSheets(doc)).to.eq(1)
            expect(doc.querySelectorAll('style').length).to.eq(
              styleElementsBefore,
            )
          })
          cy.then(() => rerender(<Icons count={0} />))
          cy.get('[data-testid="icons"] svg').should('not.exist')
          cy.then(() => expect(countAnimationSheets(doc)).to.eq(1))
        })
      })
    })

    it('animates when rendered detached, then attached to a shadow root', () => {
      cy.document().then((doc) => {
        const host = doc.createElement('div')
        doc.body.appendChild(host)
        const shadowRoot = host.attachShadow({ mode: 'open' })
        const container = doc.createElement('div')
        const root = createRoot(container)
        flushSync(() => {
          root.render(<IconStatusRunningOutline />)
        })
        shadowRoot.appendChild(container)

        cy.wrap(shadowRoot).should(() => {
          expect(countAnimationSheets(shadowRoot)).to.eq(1)
          const arc = shadowRoot.querySelector('.cy-icon-spin')!
          expect(arc.getAnimations()).to.have.length(1)
        })
        cy.then(() => {
          root.unmount()
          host.remove()
        })
      })
    })

    it('adds the stylesheet back if something else removed it', () => {
      mount(<IconStatusRunningOutline key="first" />)
      cy.document().then((doc) => {
        expect(countAnimationSheets(doc)).to.eq(1)
        doc.adoptedStyleSheets = doc.adoptedStyleSheets.filter(
          (sheet) =>
            !Array.from(sheet.cssRules).some((rule) =>
              rule.cssText.includes('cy-icon-spin'),
            ),
        )
        expect(countAnimationSheets(doc)).to.eq(0)
        mount(<IconStatusRunningOutline key="second" />)
        cy.get('svg').should('exist')
        cy.then(() => expect(countAnimationSheets(doc)).to.eq(1))
      })
    })

    it('leaves a static icon still', () => {
      mount(<IconStatusPassedSimple />)
      cy.get('svg').should('exist')
      cy.document().should((doc) => {
        expect(doc.getAnimations()).to.have.length(0)
      })
    })

    it('animates inside a shadow root, with its own stylesheet', () => {
      cy.document().then((doc) => {
        const host = doc.createElement('div')
        doc.body.appendChild(host)
        const shadowRoot = host.attachShadow({ mode: 'open' })
        const container = doc.createElement('div')
        shadowRoot.appendChild(container)
        const root = createRoot(container)
        flushSync(() => {
          root.render(
            <>
              <IconStatusRunningOutline />
              <IconStatusRunningOutline size="24" />
            </>,
          )
        })

        cy.wrap(shadowRoot).should(() => {
          const shadow = shadowRoot
          expect(shadow.querySelectorAll('svg')).to.have.length(2)
          expect(countAnimationSheets(shadow)).to.eq(1)
          const arc = shadow.querySelector('.cy-icon-spin')!
          expect(getComputedStyle(arc).animationName).to.eq('cy-icon-spin')
          const animations = Array.from(
            shadow.querySelectorAll('.cy-icon-spin'),
          ).flatMap((el) => el.getAnimations())
          expect(animations).to.have.length(2)
        })
        cy.then(() => {
          root.unmount()
          host.remove()
        })
      })
    })
  })
})

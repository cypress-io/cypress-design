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

  describe('header clicks', () => {
    const title = () => cy.contains('summary span', 'hi')

    // Holds each animation at its start, so an assertion can't race it.
    function pauseAnimations() {
      cy.window().then((win) => {
        const animate = win.Element.prototype.animate
        cy.stub(win.Element.prototype, 'animate')
          .as('animate')
          .callsFake(function (this: Element, ...args) {
            const animation = animate.apply(
              this,
              args as Parameters<typeof animate>,
            )
            animation.pause()
            return animation
          })
      })
    }

    const finishAnimation = () =>
      cy
        .get('@animate')
        .its('lastCall.returnValue')
        .then((animation) => (animation as unknown as Animation).finish())

    it('animates the body open and closed', () => {
      const onToggle = cy.stub().as('onToggle')
      pauseAnimations()
      mount(
        <Accordion title="hi" onToggle={onToggle}>
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('@animate').should('have.been.calledOnce')
      cy.get('details').should('have.attr', 'open')
      finishAnimation()

      title().realClick()
      cy.get('@animate').should('have.been.calledTwice')
      cy.get('details').should('have.attr', 'open')
      finishAnimation()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('@onToggle').should('have.been.calledTwice')
    })

    it('reopens when clicked while closing', () => {
      const onToggle = cy.stub().as('onToggle')
      pauseAnimations()
      mount(
        <Accordion title="hi" open onToggle={onToggle}>
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('@onToggle').should('have.been.calledOnceWith', false)
      title().realClick()
      cy.get('@onToggle').its('lastCall.args').should('deep.equal', [true])
      cy.get('@animate').should('have.been.calledTwice')
      finishAnimation()
      cy.get('details').should('have.attr', 'open')
    })

    it('toggles once per click in StrictMode', () => {
      const onToggle = cy.stub().as('onToggle')
      mount(
        <React.StrictMode>
          <Accordion title="hi" onToggle={onToggle}>
            Content
          </Accordion>
        </React.StrictMode>,
      )

      title().realClick()
      cy.get('details').should('have.attr', 'open')
      cy.get('@onToggle').should('have.been.calledOnceWith', true)
      title().realClick()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('@onToggle').should('have.been.calledTwice')
    })

    it('animates when the parent controls open through onToggle', () => {
      function Controlled() {
        const [open, setOpen] = React.useState(false)
        return (
          <Accordion title="hi" open={open} onToggle={setOpen}>
            Content
          </Accordion>
        )
      }
      pauseAnimations()
      mount(<Controlled />)

      title().realClick()
      cy.get('@animate').should('have.been.calledOnce')
      cy.get('details').should('have.attr', 'open')
      finishAnimation()
      title().realClick()
      cy.get('@animate').should('have.been.calledTwice')
      finishAnimation()
      cy.get('details').should('not.have.attr', 'open')
    })

    it('follows the open prop when it changes during an animation', () => {
      function Controlled() {
        const [open, setOpen] = React.useState(false)
        return (
          <>
            <button data-cy="close" onClick={() => setOpen(false)}>
              Close
            </button>
            <Accordion title="hi" open={open} onToggle={setOpen}>
              Content
            </Accordion>
          </>
        )
      }
      pauseAnimations()
      mount(<Controlled />)

      title().realClick()
      cy.get('@animate').should('have.been.calledOnce')
      cy.get('[data-cy=close]').click()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('details > div').should(($body) => {
        expect($body.get(0).style.height).to.equal('')
      })
      title().realClick()
      cy.get('details').should('have.attr', 'open')
    })

    it('stays closed when the parent closes it before the first frame', () => {
      const setOpen = cy.stub().as('setOpen')
      function Controlled() {
        const [open, set] = React.useState(false)
        React.useEffect(() => {
          if (open) set(false)
        }, [open])
        return (
          <Accordion
            title="hi"
            open={open}
            onToggle={(next) => {
              setOpen(next)
              set(next)
            }}
          >
            Content
          </Accordion>
        )
      }
      mount(<Controlled />)

      title().realClick()
      cy.get('@setOpen').should('have.been.calledOnceWith', true)
      cy.wait(300) // longer than an opening animation
      cy.get('details').should('not.have.attr', 'open')
    })

    it('ends closed after two clicks in one frame', () => {
      const onToggle = cy.stub().as('onToggle')
      mount(
        <Accordion title="hi" onToggle={onToggle}>
          Content
        </Accordion>,
      )

      cy.get('summary').then(($summary) => {
        $summary.get(0).click()
        $summary.get(0).click()
      })
      cy.get('@onToggle').its('lastCall.args').should('deep.equal', [false])
      cy.wait(300) // longer than an opening animation
      cy.get('details').should('not.have.attr', 'open')
    })

    it('stays open when a closing finishes as it is reopened', () => {
      const onToggle = cy.stub().as('onToggle')
      pauseAnimations()
      mount(
        <Accordion title="hi" open onToggle={onToggle}>
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('@animate')
        .its('lastCall.returnValue')
        .then((closing) => {
          cy.get('summary').then(($summary) => {
            $summary.get(0).click()
            ;(closing as unknown as Animation).finish()
          })
        })
      cy.get('@animate').should('have.been.calledTwice')
      cy.get('details').should('have.attr', 'open')
      finishAnimation()
      cy.get('details').should('have.attr', 'open')
      cy.get('@onToggle')
        .its('args')
        .should('deep.equal', [[false], [true]])
    })

    it('ends closed after two more clicks while closing', () => {
      const onToggle = cy.stub().as('onToggle')
      pauseAnimations()
      mount(
        <Accordion title="hi" open onToggle={onToggle}>
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('summary').then(($summary) => {
        $summary.get(0).click()
        $summary.get(0).click()
      })
      cy.get('@onToggle')
        .its('args')
        .should('deep.equal', [[false], [true], [false]])
      finishAnimation()
      cy.get('details').should('not.have.attr', 'open')
    })

    it('keeps a selected radio button selected when reopened', () => {
      mount(
        <Accordion title="hi" open>
          <label>
            <input type="radio" name="choice" value="a" defaultChecked /> A
          </label>
          <label>
            <input type="radio" name="choice" value="b" /> B
          </label>
        </Accordion>,
      )

      title().realClick()
      cy.get('details').should('not.have.attr', 'open')
      title().realClick()
      cy.wait(300) // longer than an opening animation
      cy.get('input[value="a"]').should('be.checked')
    })

    it('opens to the full height of an open exclusive details inside it', () => {
      pauseAnimations()
      mount(
        <Accordion title="hi" open>
          <details name="inner" open>
            <summary>Inner</summary>
            <p style={{ height: 100 }}>Inner body</p>
          </details>
          <details name="inner">
            <summary>Other</summary>
          </details>
        </Accordion>,
      )

      title().realClick()
      finishAnimation()
      title().realClick()
      cy.get('@animate').should('have.been.calledTwice')
      cy.get('@animate')
        .its('lastCall.args.0.height.1')
        .then((endHeight) => {
          finishAnimation()
          cy.get('details')
            .first()
            .children('div')
            .should(($content) =>
              expect(endHeight).to.equal(`${$content[0].offsetHeight}px`),
            )
        })
    })

    it('opens a lazy body to its full height the first time', () => {
      pauseAnimations()
      mount(
        <Accordion title="hi" lazy>
          <p style={{ height: 100 }}>Lazy body</p>
        </Accordion>,
      )

      title().realClick()
      cy.get('@animate')
        .its('lastCall.args.0.height.1')
        .then((endHeight) => {
          finishAnimation()
          cy.get('details')
            .children('div')
            .should(($content) => {
              expect($content[0].offsetHeight).to.be.greaterThan(100)
              expect(endHeight).to.equal(`${$content[0].offsetHeight}px`)
            })
        })
    })

    it('toggles without animating where Element.animate is missing', () => {
      const onToggle = cy.stub().as('onToggle')
      cy.window().then((win) => {
        cy.stub(win.Element.prototype, 'animate').value(undefined)
      })
      mount(
        <Accordion title="hi" onToggle={onToggle}>
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('details').should('have.attr', 'open')
      cy.wait(50) // past the frame an opening would wait for
      title().realClick()
      cy.get('details').should('not.have.attr', 'open')
      cy.get('@onToggle')
        .its('args')
        .should('deep.equal', [[true], [false]])
    })

    it('opens when onClickSummary already opened the element', () => {
      const onToggle = cy.stub().as('onToggle')
      mount(
        <Accordion
          title="hi"
          onToggle={onToggle}
          onClickSummary={(event) => {
            const summary = event.currentTarget as HTMLElement
            summary.closest('details')!.open = true
            return undefined
          }}
        >
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('@onToggle').should('have.been.calledOnceWith', true)
      cy.get('details').should('have.attr', 'open')
    })

    it('lets the click reach ancestor listeners, toggled or not', () => {
      const onDetailsClick = cy.stub().as('onDetailsClick')
      const onDocumentClick = cy.stub().as('onDocumentClick')
      cy.document().then((doc) =>
        doc.addEventListener('click', onDocumentClick, { once: true }),
      )
      mount(
        <Accordion
          title="hi"
          onClickSummary={() => false}
          onClick={onDetailsClick}
        >
          Content
        </Accordion>,
      )

      title().realClick()
      cy.get('@onDetailsClick').should('have.been.calledOnce')
      cy.get('@onDocumentClick').should('have.been.calledOnce')
      cy.get('details').should('not.have.attr', 'open')
    })

    it('uses the latest callbacks', () => {
      const first = cy.stub().as('first')
      const second = cy.stub().as('second')
      mount(<Accordion title="hi" onToggle={first} />).then(({ rerender }) =>
        rerender(<Accordion title="hi" onToggle={second} />),
      )

      title().realClick()
      cy.get('@second').should('have.been.calledOnceWith', true)
      cy.get('@first').should('not.have.been.called')
    })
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

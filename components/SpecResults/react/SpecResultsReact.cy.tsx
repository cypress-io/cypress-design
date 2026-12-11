/// <reference types="cypress" />
import * as React from 'react'
import { createPortal } from 'react-dom'
import { mount } from 'cypress/react'
import { SpecResults } from './SpecResults'
import type { SpecResultsProps } from './SpecResults'

function mountStory(props: SpecResultsProps) {
  mount(
    <div className="p-8">
      <SpecResults {...props} />
    </div>,
  )
}

describe('<SpecResults /> React', () => {
  it('indeterminate: renders a single "Testing in progress" pill with no counts known', () => {
    mountStory({ results: {} })
    cy.get('[data-cy="spec-results-pill-running"]').should(
      'contain.text',
      'Testing in progress',
    )
    cy.get('[data-cy^="spec-results-pill-"]').should('have.length', 1)
  })

  it('running: queued only (nothing claimed yet) still shows the remaining pill', () => {
    mountStory({ results: { queued: 20 } })
    cy.get('[data-cy="spec-results-pill-running"]').should(
      'contain.text',
      '20 specs remaining',
    )
    cy.get('[data-cy^="spec-results-pill-"]').should('have.length', 1)
  })

  it('running: nothing finished yet shows only the remaining pill', () => {
    mountStory({ results: { running: 4, queued: 20 } })
    cy.get('[data-cy="spec-results-pill-running"]').should(
      'contain.text',
      '24 specs remaining',
    )
    cy.get('[data-cy^="spec-results-pill-"]').should('have.length', 1)
  })

  it('running: partial results renders every non-zero pill in fixed order', () => {
    mountStory({
      results: { failed: 1, passed: 18, skipped: 1, running: 2, queued: 3 },
    })
    cy.get('[data-cy^="spec-results-pill-"]').then(($pills) => {
      const order = $pills.toArray().map((el) => el.getAttribute('data-cy'))
      expect(order).to.deep.equal([
        'spec-results-pill-failed',
        'spec-results-pill-passed',
        'spec-results-pill-skipped',
        'spec-results-pill-running',
      ])
    })
    cy.get('[data-cy="spec-results-pill-failed"]').should(
      'contain.text',
      '1 failed spec',
    )
    cy.get('[data-cy="spec-results-pill-passed"]').should(
      'contain.text',
      '18 passed specs',
    )
    cy.get('[data-cy="spec-results-pill-skipped"]').should(
      'contain.text',
      '1 skipped spec',
    )
    cy.get('[data-cy="spec-results-pill-running"]').should(
      'contain.text',
      '5 specs remaining',
    )
  })

  it('running: all passing so far', () => {
    mountStory({ results: { passed: 22, running: 2 } })
    cy.get('[data-cy="spec-results-pill-passed"]').should(
      'contain.text',
      '22 passed specs',
    )
    cy.get('[data-cy="spec-results-pill-running"]').should(
      'contain.text',
      '2 specs remaining',
    )
  })

  it('running: shows the Cancel run button only when onCancel is passed, and fires it on click', () => {
    const onCancel = cy.stub().as('onCancel')
    mountStory({ results: { passed: 1, running: 1 }, onCancel })
    cy.get('[data-cy="spec-results-cancel"]').should('exist').click()
    cy.get('@onCancel').should('have.been.calledOnce')
  })

  it('scheduled to complete: swaps the remaining pill for a countdown and links to settings', () => {
    mountStory({
      results: { failed: 1, passed: 28, skipped: 2 },
      scheduledToComplete: '60s',
    })
    cy.get('[data-cy="spec-results-pill-running"]')
      .should('contain.text', '60s remaining')
      .should('have.attr', 'href', '../../settings/general')
    cy.get('[data-cy="spec-results-cancel"]').should('not.exist')
  })

  it('scheduled to complete: hides Archive even though nothing is running or queued', () => {
    mountStory({
      results: { failed: 1, passed: 28, skipped: 2 },
      scheduledToComplete: '60s',
      onArchive: () => {},
    })
    cy.get('[data-cy="spec-results-archive"]').should('not.exist')
  })

  it('an isComplete override takes precedence over scheduledToComplete: no countdown pill, Archive shows', () => {
    mountStory({
      results: { failed: 1, passed: 28, skipped: 2 },
      scheduledToComplete: '60s',
      isComplete: true,
      onArchive: () => {},
    })
    cy.get('[data-cy="spec-results-pill-running"]').should('not.exist')
    cy.get('[data-cy="spec-results-archive"]').should('exist')
    // The tick-bar shouldn't carry the trailing "still live" running
    // segment either once isComplete says otherwise.
    cy.get('[data-cy="spec-results-bar"] .cy-spec-results-running-tick').should(
      'not.exist',
    )
  })

  it('scheduled to complete: explains the delay on hover', () => {
    mountStory({
      results: { failed: 1, passed: 28, skipped: 2 },
      scheduledToComplete: '60s',
    })
    cy.get('[data-cy="spec-results-pill-running"]').realHover()
    cy.get('[data-cy="spec-results-pill-running-tooltip"]')
      .should('be.visible')
      .should('contain.text', 'Run Completion Delay')
      .should('contain.text', 'new groups to join')
    // The tooltip carries its own clickable CTA (same href as the pill
    // itself) rather than relying on the reader knowing to click through
    // the tooltip to the pill underneath.
    cy.get('[data-cy="spec-results-pill-running-tooltip"] a')
      .should('contain.text', 'Update setting')
      .should('have.attr', 'href', '../../settings/general')
  })

  it('complete: all specs passed has no remaining pill, and hides Cancel even if onCancel is passed', () => {
    mountStory({ results: { passed: 31 }, onCancel: () => {} })
    cy.get('[data-cy="spec-results-pill-passed"]').should(
      'contain.text',
      '31 passed specs',
    )
    cy.get('[data-cy="spec-results-pill-running"]').should('not.exist')
    cy.get('[data-cy="spec-results-cancel"]').should('not.exist')
  })

  it('isComplete overrides a still-queued run to show the Archive button, and fires onArchive on click', () => {
    const onArchive = cy.stub().as('onArchive')
    mountStory({
      results: { passed: 3, errored: 2, queued: 20 },
      onArchive,
      isComplete: true,
    })
    cy.get('[data-cy="spec-results-archive"]').should('exist').click()
    cy.get('@onArchive').should('have.been.calledOnce')
  })

  it('without the isComplete override, a still-queued run hides Archive', () => {
    mountStory({
      results: { passed: 3, errored: 2, queued: 20 },
      onArchive: () => {},
    })
    cy.get('[data-cy="spec-results-archive"]').should('not.exist')
  })

  it('complete: with failed specs', () => {
    mountStory({ results: { failed: 1, passed: 28, skipped: 2 } })
    cy.get('[data-cy="spec-results-pill-failed"]').should(
      'contain.text',
      '1 failed spec',
    )
  })

  it('complete: with errored specs', () => {
    mountStory({
      results: { failed: 2, errored: 3, passed: 15, skipped: 1 },
    })
    cy.get('[data-cy="spec-results-pill-errored"]').should(
      'contain.text',
      '3 errored specs',
    )
  })

  it('skipped and cancelled are separate inputs that combine into one pill and link', () => {
    mountStory({
      results: { passed: 20, skipped: 1, cancelled: 2 },
    })
    cy.get('[data-cy="spec-results-pill-skipped"]')
      .should('contain.text', '3 skipped specs')
      .should(
        'have.attr',
        'href',
        'specs?specStatus=' + encodeURIComponent('["NOTESTS","CANCELLED"]'),
      )
  })

  it('skipped pill shows a no-tests/auto-cancellation breakdown on hover when both are nonzero', () => {
    mountStory({
      results: { passed: 20, skipped: 2, cancelled: 1 },
    })
    // Use realHover so Floating UI's hover interaction fires correctly.
    cy.get('[data-cy="spec-results-pill-skipped"]').realHover()
    cy.get('[data-cy="spec-results-pill-skipped-tooltip"]')
      .should('be.visible')
      .should('contain.text', '2 specs skipped with no tests')
      .should('contain.text', '1 spec skipped via Auto Cancellation')
    // The Auto Cancellation row borrows the DS's lightning-bolt icon
    // (indigo, "time saved") rather than reusing the plain skipped icon.
    cy.contains(
      '[data-cy="spec-results-pill-skipped-tooltip"] div',
      'Auto Cancellation',
    )
      .find('svg')
      .should('have.class', 'icon-dark-indigo-300')
  })

  it('skipped pill shows Manual Cancellation instead of Auto when cancelledReason is manual', () => {
    mountStory({
      results: {
        passed: 20,
        skipped: 2,
        cancelled: 1,
        cancelledReason: 'manual',
      },
    })
    cy.get('[data-cy="spec-results-pill-skipped"]').realHover()
    cy.get('[data-cy="spec-results-pill-skipped-tooltip"]')
      .should('be.visible')
      .should('contain.text', '1 spec skipped via Manual Cancellation')
      .should('not.contain.text', 'Auto Cancellation')
    // Manual Cancellation reuses the plain skipped/ban icon, not the
    // lightning bolt -- nothing was "saved" by automation here.
    cy.contains(
      '[data-cy="spec-results-pill-skipped-tooltip"] div',
      'Manual Cancellation',
    )
      .find('svg')
      .should('not.have.class', 'icon-dark-indigo-300')
  })

  it('skipped pill still shows the reason on hover even with only one cause', () => {
    mountStory({ results: { passed: 20, skipped: 3 } })
    cy.get('[data-cy="spec-results-pill-skipped"]').realHover()
    cy.get('[data-cy="spec-results-pill-skipped-tooltip"]')
      .should('be.visible')
      .should('contain.text', '3 specs skipped with no tests')
      .should('not.contain.text', 'Auto Cancellation')
  })

  it('remaining pill shows a running/queued breakdown on hover when both are nonzero', () => {
    mountStory({ results: { passed: 10, running: 2, queued: 5 } })
    cy.get('[data-cy="spec-results-pill-running"]').realHover()
    cy.get('[data-cy="spec-results-pill-running-tooltip"]')
      .should('be.visible')
      .should('contain.text', '2 specs running')
      .should('contain.text', '5 specs queued')
  })

  it('remaining pill still shows a tooltip naming the cause when only queued specs exist', () => {
    mountStory({ results: { queued: 20 } })
    cy.get('[data-cy="spec-results-pill-running"]').realHover()
    cy.get('[data-cy="spec-results-pill-running-tooltip"]')
      .should('be.visible')
      .should('contain.text', '20 specs queued')
      .should('not.contain.text', 'running')
  })

  it('remaining pill still shows a tooltip naming the cause when only running specs exist', () => {
    mountStory({ results: { passed: 1, running: 3 } })
    cy.get('[data-cy="spec-results-pill-running"]').realHover()
    cy.get('[data-cy="spec-results-pill-running-tooltip"]')
      .should('be.visible')
      .should('contain.text', '3 specs running')
      .should('not.contain.text', 'queued')
  })

  it('stacks based on its own container width, not the viewport', () => {
    // The viewport stays at Cypress's default (>640px) -- only the wrapper
    // narrows. If this were still a viewport sm: media query, it would stay
    // row-direction here; a @container query correctly stacks it instead.
    mount(
      <div className="p-8" style={{ width: 300 }}>
        <SpecResults
          results={{ failed: 1, passed: 18, skipped: 1, running: 2, queued: 3 }}
        />
      </div>,
    )
    cy.get('[data-cy="spec-results-pill-failed"]')
      .parent()
      .should('have.css', 'flex-direction', 'column')
  })

  it('pills link to the Specs tab filtered to the right status(es)', () => {
    mountStory({
      results: { failed: 1, errored: 1, skipped: 1, passed: 1 },
    })
    cy.get('[data-cy="spec-results-pill-failed"]').should(
      'have.attr',
      'href',
      'specs?specStatus=' + encodeURIComponent('["FAILED"]'),
    )
    cy.get('[data-cy="spec-results-pill-errored"]').should(
      'have.attr',
      'href',
      'specs?specStatus=' + encodeURIComponent('["ERRORED","TIMEDOUT"]'),
    )
    cy.get('[data-cy="spec-results-pill-skipped"]').should(
      'have.attr',
      'href',
      'specs?specStatus=' + encodeURIComponent('["NOTESTS","CANCELLED"]'),
    )
  })

  it('renderLink overrides pill navigation, receiving href, content, and the className/data-cy/data-fs-element props', () => {
    const renderLink = cy
      .stub()
      .callsFake((href: string, children: React.ReactNode, props) => (
        <a href={href} {...props} data-testid="custom-link">
          {children}
        </a>
      ))
      .as('renderLink')
    mountStory({
      results: { failed: 1 },
      renderLink,
      trackingContext: 'Run - Detail',
    })
    cy.get('[data-cy="spec-results-pill-failed"]')
      .should('have.attr', 'data-testid', 'custom-link')
      .should(
        'have.attr',
        'href',
        'specs?specStatus=' + encodeURIComponent('["FAILED"]'),
      )
      .should(
        'have.attr',
        'data-fs-element',
        'Run - Detail - Spec Results - Failed Specs',
      )
      .should('contain.text', '1 failed spec')
    cy.get('@renderLink').should('have.been.called')
  })

  it('without renderLink, pills fall back to a plain <a>', () => {
    mountStory({ results: { failed: 1 } })
    cy.get('[data-cy="spec-results-pill-failed"]').should(($el) => {
      expect($el.prop('tagName')).to.equal('A')
    })
  })

  it('the tick-bar renders one segment per distinct status, in order, sized by proportion', () => {
    mountStory({
      results: { failed: 1, passed: 18, skipped: 1, running: 2, queued: 3 },
    })
    cy.get('[data-cy="spec-results-bar"]')
      .children()
      .should('have.length', 5)
      .then(($segments) => {
        const flexValues = $segments.toArray().map((el) => el.style.flex)
        expect(flexValues).to.deep.equal([
          '1 0 0%',
          '18 0 0%',
          '1 0 0%',
          '2 0 0%',
          '3 0 0%',
        ])
      })
  })

  it('the running segment shimmers; the trailing queued segment is an empty track', () => {
    mountStory({
      results: { failed: 1, passed: 18, skipped: 1, running: 2, queued: 3 },
    })
    // failed, passed, skipped, running, unclaimed -- fixed STATUS_ORDER.
    cy.get('[data-cy="spec-results-bar"]')
      .children()
      .eq(3)
      .should('have.class', 'cy-spec-results-running-tick')
    cy.get('[data-cy="spec-results-bar"]')
      .children()
      .eq(4)
      .should('have.class', 'bg-transparent')
  })

  it('running and queued render as separate tick-bar segments, unlike the combined remaining pill', () => {
    mountStory({ results: { running: 2, queued: 3 } })
    cy.get('[data-cy="spec-results-pill-running"]').should(
      'contain.text',
      '5 specs remaining',
    )
    cy.get('[data-cy="spec-results-bar"]').children().should('have.length', 2)
  })

  it('a single-status complete run fills the bar with one flush segment', () => {
    mountStory({ results: { passed: 31 } })
    cy.get('[data-cy="spec-results-bar"]')
      .children()
      .should('have.length', 1)
      .should('have.class', 'bg-jade-400')
      .should('have.class', 'rounded-tl-none')
      .should('have.class', 'rounded-tr-none')
  })

  it('the bar fills fully orange when the run is complete with zero specs found', () => {
    mountStory({ results: {}, isComplete: true })
    cy.get('[data-cy="spec-results-bar"]')
      .children()
      .should('have.length', 1)
      .should('have.class', 'bg-orange-400')
  })
})

const band = 'cy-spec-results-shimmer-band'
const running: SpecResultsProps['results'] = {
  passed: 4,
  running: 2,
  queued: 1,
}

function sheetsWithShimmer(root: Document | ShadowRoot) {
  return [...root.adoptedStyleSheets, ...Array.from(root.styleSheets)].filter(
    (sheet) =>
      Array.from(sheet.cssRules).some((rule) =>
        rule.cssText.includes('.cy-spec-results-running-tick::after'),
      ),
  )
}

function shimmerAnimations(root: Document | ShadowRoot) {
  return root
    .getAnimations()
    .filter((animation) => (animation as CSSAnimation).animationName === band)
}

// Rendered through a portal so the strips live inside the host's shadow root.
function ShadowHost({ children }: { children: React.ReactNode }) {
  const [root, setRoot] = React.useState<ShadowRoot | null>(null)
  const attach = React.useCallback((host: HTMLDivElement | null) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: 'open' }))
  }, [])
  return (
    <div data-cy="shadow-host" ref={attach}>
      {root && createPortal(children, root)}
    </div>
  )
}

function Strips({ count }: { count: number }) {
  return (
    <div className="p-8">
      {Array.from({ length: count }, (_, index) => (
        <SpecResults key={index} results={running} />
      ))}
    </div>
  )
}

function emulateReducedMotion(reduce: boolean) {
  cy.then(() =>
    Cypress.automation('remote:debugger:protocol', {
      command: 'Emulation.setEmulatedMedia',
      params: {
        features: [
          { name: 'prefers-reduced-motion', value: reduce ? 'reduce' : '' },
        ],
      },
    }),
  )
}

describe('<SpecResults /> React — running tick shimmer', () => {
  it('registers one stylesheet in the document for 50 strips, and keeps it after unmount', () => {
    mount(<Strips count={50} />)
    cy.get('[data-cy="spec-results"]').should('have.length', 50)
    cy.document().then((doc) => {
      expect(sheetsWithShimmer(doc)).to.have.length(1)
    })
    mount(<Strips count={0} />)
    cy.get('[data-cy="spec-results"]').should('not.exist')
    cy.document().then((doc) => {
      expect(sheetsWithShimmer(doc)).to.have.length(1)
    })
    mount(<Strips count={50} />)
    cy.document().then((doc) => {
      expect(sheetsWithShimmer(doc)).to.have.length(1)
    })
  })

  it('keeps the running tick color and shimmers it', () => {
    mountStory({ results: running })
    cy.get('.cy-spec-results-running-tick').should(($tick) => {
      expect(getComputedStyle($tick[0]).backgroundColor).to.equal(
        'rgb(100, 112, 243)',
      )
      expect(getComputedStyle($tick[0], '::after').animationName).to.equal(band)
    })
  })

  it('registers one stylesheet in a shadow root, where the band animates', () => {
    mount(
      <ShadowHost>
        <Strips count={50} />
      </ShadowHost>,
    )
    cy.get('[data-cy="shadow-host"]')
      .should(($host) => {
        const root = $host[0].shadowRoot!
        expect(sheetsWithShimmer(root)).to.have.length(1)
        expect(shimmerAnimations(root)).to.have.length(50)
      })
      .then(($host) => {
        const target = () =>
          $host[0].shadowRoot!.querySelector('.cy-spec-results-running-tick')!
        const start = getComputedStyle(target(), '::after').transform
        cy.get('[data-cy="shadow-host"]').should(() => {
          expect(getComputedStyle(target(), '::after').transform).not.to.equal(
            start,
          )
        })
      })
  })

  describe('with prefers-reduced-motion', () => {
    before(function () {
      // Media emulation goes through the Chrome DevTools Protocol.
      if (Cypress.browser.family !== 'chromium') this.skip()
    })

    afterEach(() => {
      if (Cypress.browser.family === 'chromium') emulateReducedMotion(false)
    })

    it('stops the shimmer, including when the setting changes while mounted', () => {
      mount(<Strips count={3} />)
      cy.document().should((doc) => {
        expect(shimmerAnimations(doc)).to.have.length(3)
      })
      emulateReducedMotion(true)
      cy.document().should((doc) => {
        expect(doc.getAnimations()).to.have.length(0)
      })
      cy.get('.cy-spec-results-running-tick').each(($tick) => {
        expect(getComputedStyle($tick[0], '::after').display).to.equal('none')
      })
      emulateReducedMotion(false)
      cy.document().should((doc) => {
        expect(shimmerAnimations(doc)).to.have.length(3)
      })
    })

    it('never starts the shimmer when the setting is already on', () => {
      emulateReducedMotion(true)
      mount(<Strips count={3} />)
      cy.get('.cy-spec-results-running-tick').should('have.length', 3)
      cy.document().should((doc) => {
        expect(doc.getAnimations()).to.have.length(0)
      })
    })
  })
})

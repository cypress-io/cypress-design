/// <reference types="cypress" />
import * as React from 'react'
import { createPortal } from 'react-dom'
import { mount } from 'cypress/react'
import { ProgressBar, type ProgressBarProps } from './ProgressBar'
import assertions from '../assertions'

function mountStory(props: ProgressBarProps = {}) {
  mount(
    <div className="w-96 p-8">
      <ProgressBar aria-label="Progress" {...props} />
    </div>,
  )
}

describe('<ProgressBar /> React', () => {
  assertions(mountStory)

  it('forwards a ref to the track', () => {
    const ref = React.createRef<HTMLDivElement>()
    mount(<ProgressBar ref={ref} value={50} aria-label="Progress" />)
    cy.get('[data-cy="progress-bar"]').then(($bar) => {
      expect(ref.current).to.equal($bar[0])
    })
  })
})

const band = 'cy-progress-bar-shimmer-band'

function sheetsWithShimmer(root: Document | ShadowRoot) {
  return [...root.adoptedStyleSheets, ...Array.from(root.styleSheets)].filter(
    (sheet) =>
      Array.from(sheet.cssRules).some((rule) =>
        rule.cssText.includes('.cy-progress-bar-active::after'),
      ),
  )
}

function shimmerAnimations(root: Document | ShadowRoot) {
  return root
    .getAnimations()
    .filter((animation) => (animation as CSSAnimation).animationName === band)
}

// Rendered through a portal so the bars live inside the host's shadow root.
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

function Bars({ count }: { count: number }) {
  return (
    <div className="w-96 p-8">
      {Array.from({ length: count }, (_, index) => (
        <ProgressBar key={index} value={40} active aria-label="Progress" />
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

describe('<ProgressBar /> React — shimmer style', () => {
  it('registers one stylesheet in the document for 50 bars, and keeps it after unmount', () => {
    mount(<Bars count={50} />)
    cy.get('[data-cy="progress-bar"]').should('have.length', 50)
    cy.document().then((doc) => {
      expect(sheetsWithShimmer(doc)).to.have.length(1)
    })
    mount(<Bars count={0} />)
    cy.get('[data-cy="progress-bar"]').should('not.exist')
    cy.document().then((doc) => {
      expect(sheetsWithShimmer(doc)).to.have.length(1)
    })
    mount(<Bars count={50} />)
    cy.document().then((doc) => {
      expect(sheetsWithShimmer(doc)).to.have.length(1)
    })
  })

  it('registers one stylesheet in a shadow root, where the band animates', () => {
    mount(
      <ShadowHost>
        <Bars count={50} />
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
          $host[0].shadowRoot!.querySelector('[data-cy="progress-bar-fill"]')!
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
      mount(<Bars count={3} />)
      cy.document().should((doc) => {
        expect(shimmerAnimations(doc)).to.have.length(3)
      })
      emulateReducedMotion(true)
      cy.document().should((doc) => {
        expect(doc.getAnimations()).to.have.length(0)
      })
      cy.get('[data-cy="progress-bar-fill"]').each(($fill) => {
        expect(getComputedStyle($fill[0], '::after').display).to.equal('none')
      })
      emulateReducedMotion(false)
      cy.document().should((doc) => {
        expect(shimmerAnimations(doc)).to.have.length(3)
      })
    })

    it('never starts the shimmer when the setting is already on', () => {
      emulateReducedMotion(true)
      mount(<Bars count={3} />)
      cy.get('[data-cy="progress-bar-fill"]').should('have.length', 3)
      cy.document().should((doc) => {
        expect(doc.getAnimations()).to.have.length(0)
      })
    })
  })
})

// One snapshot of every resting state, mirroring the Vue docs gallery
// (docs/src/demos/ProgressBar/AllStates.vue), instead of one per test. It
// lives here rather than as a docs AllStates.tsx so the docs page keeps a
// single gallery.
const sizes = ['6', '8', '12'] as const
const colors = [
  'indigo',
  'indigo-light',
  'purple',
  'teal',
  'jade',
  'red',
  'orange',
  'gray',
] as const
const segments = [
  { value: 233, label: 'Open mode' },
  { value: 179, label: 'Run mode', color: 'teal' as const },
]

describe('<ProgressBar /> React — all states', { viewportWidth: 1280 }, () => {
  it('renders every size, color, state, and theme', () => {
    mount(
      <div className="flex w-96 flex-col gap-4 p-8">
        {sizes.map((size) => (
          <ProgressBar key={size} size={size} value={36} aria-label={size} />
        ))}
        {colors.map((color) => (
          <ProgressBar
            key={color}
            color={color}
            value={60}
            aria-label={color}
          />
        ))}
        <ProgressBar value={36} active aria-label="Active" />
        <ProgressBar max={412} segments={segments} aria-label="Segments" />
        <div className="flex flex-col gap-4 rounded bg-gray-1000 p-4">
          {colors.map((color) => (
            <ProgressBar
              key={color}
              theme="dark"
              color={color}
              value={60}
              aria-label={`${color}, dark`}
            />
          ))}
          <ProgressBar
            theme="dark"
            max={412}
            segments={segments}
            aria-label="Segments, dark"
          />
        </div>
      </div>,
    )
    cy.get('[data-cy="progress-bar"]').should('have.length', 22)
    cy.percySnapshot('ProgressBar all states - react')
  })
})

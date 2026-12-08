/// <reference types="cypress" />
import * as React from 'react'
import { mount } from 'cypress/react'
import { RunResults } from './RunResults'
import assertions from '../assertions'
import {
  RunStatusHoverBorderClasses,
  RunStatusKeys,
  type RunResultsProps,
} from '@cypress-design/constants-runresults'

function mountStory(props: Partial<RunResultsProps> = {}) {
  mount(
    <div className="p-8">
      <RunResults
        passed={props.passed ?? 0}
        failed={props.failed ?? 0}
        skipped={props.skipped ?? 0}
        pending={props.pending ?? 0}
        flaky={props.flaky}
        selfHealed={props.selfHealed}
        showSelfHealed={props.showSelfHealed}
        theme={props.theme}
        expanded={props.expanded}
        links={props.links}
        renderLink={props.renderLink}
        showTooltip={props.showTooltip}
        className={props.className}
        pillClassName={props.pillClassName}
        runStatus={props.runStatus}
      />
    </div>,
  )
}

describe('<RunResults /> React', () => {
  assertions(mountStory, 'react')

  it('renders a custom link via renderLink', () => {
    mountStory({
      passed: 22,
      failed: 0,
      skipped: 0,
      pending: 0,
      links: { passed: '#passed' },
      renderLink: (href, children) => (
        <button data-href={href}>{children as React.ReactNode}</button>
      ),
    })
    cy.get('button[data-href="#passed"]').should('exist')
  })

  it('passes the computed link className to renderLink', () => {
    mountStory({
      passed: 22,
      links: { passed: '#passed' },
      renderLink: (href, children, className) => (
        <button data-href={href} className={className as string}>
          {children as React.ReactNode}
        </button>
      ),
    })
    // The custom link receives the default link styling so it matches a native <a>.
    cy.get('button[data-href="#passed"]')
      .should('have.class', 'no-underline')
      .and('have.class', 'px-[6px]')
  })

  describe('run-status pill', () => {
    const runStatus = { buildNumber: 468, status: 'passed' as const }

    it('renders on its own when there are no counts', () => {
      mountStory({ runStatus })
      cy.get('[data-cy="run-status"]').should('exist')
      cy.get('[data-cy="run-status-icon"]').should('exist')
      cy.get('[data-cy="run-status-build-number"]').should('contain', '#468')
      cy.get('[data-cy="run-results"] ul').should('not.exist')
    })

    it('renders ahead of the test counts', () => {
      mountStory({ runStatus, passed: 22, failed: 4 })
      cy.get('[data-cy="run-results"]')
        .children()
        .should('have.length', 2)
        .first()
        .should('have.attr', 'data-cy', 'run-status')
    })

    it('shows the branch as plain text after a divider', () => {
      mountStory({
        runStatus: { ...runStatus, branch: 'develop', href: '#run-468' },
      })
      cy.get('[data-cy="run-status-branch-icon"]').should('exist')
      cy.get('[data-cy="run-status-branch"]')
        .should('contain', 'develop')
        .closest('a')
        .should('not.exist')
      cy.get('[data-cy="run-status-link"]').should(
        'have.class',
        'after:border-r',
      )
    })

    it('has no divider without a branch', () => {
      mountStory({ runStatus: { ...runStatus, href: '#run-468' } })
      cy.get('[data-cy="run-status-link"]').should(
        'not.have.class',
        'after:border-r',
      )
      cy.get('[data-cy="run-status-branch"]').should('not.exist')
    })

    it('links #N with a native <a> when href is set', () => {
      mountStory({ runStatus: { ...runStatus, href: '#run-468' } })
      cy.get('[data-cy="run-status-link"]')
        .should('have.attr', 'href', '#run-468')
        .and('contain', '#468')
    })

    it('renders no link without href', () => {
      mountStory({ runStatus })
      cy.get('[data-cy="run-status"] a').should('not.exist')
    })

    it('links #N through renderLink, passing the link classes', () => {
      mountStory({
        runStatus: { ...runStatus, href: '#run-468' },
        renderLink: (href, children, className) => (
          <button data-href={href} className={className}>
            {children as React.ReactNode}
          </button>
        ),
      })
      cy.get('button[data-href="#run-468"]')
        .should('have.class', 'focus-visible:outline-indigo-500')
        .find('[data-cy="run-status-build-number"]')
        .should('contain', '#468')
      cy.get('[data-cy="run-status-link"]').should('not.exist')
    })

    it('adds the status-colored hover border only for variant "link"', () => {
      const hoverBorder =
        'hover:after:shadow-[inset_0_0_0_1px_theme(colors.red.400)]'
      mountStory({ runStatus: { buildNumber: 1, status: 'failed' } })
      cy.get('[data-cy="run-status"]').should('not.have.class', hoverBorder)
      mountStory({
        runStatus: { buildNumber: 1, status: 'failed', variant: 'link' },
      })
      cy.get('[data-cy="run-status"]').should('have.class', hoverBorder)
    })

    it('colors #N per theme', () => {
      mountStory({ runStatus: { buildNumber: 1, status: 'failed' } })
      cy.get('[data-cy="run-status-build-number"]').should(
        'have.class',
        'text-red-500',
      )
      mountStory({
        runStatus: { buildNumber: 1, status: 'failed' },
        theme: 'dark',
      })
      cy.get('[data-cy="run-status-build-number"]').should(
        'have.class',
        'text-red-300',
      )
    })

    it('uses its own surface and branch color per theme', () => {
      mountStory({ runStatus: { ...runStatus, branch: 'develop' } })
      cy.get('[data-cy="run-status"]').should('have.class', 'bg-gray-50')
      cy.get('[data-cy="run-status-branch"]').should(
        'have.class',
        'text-gray-700',
      )
      mountStory({
        runStatus: { ...runStatus, branch: 'develop' },
        theme: 'dark',
      })
      cy.get('[data-cy="run-status"]').should('have.class', 'bg-gray-950')
      cy.get('[data-cy="run-status-branch"]').should(
        'have.class',
        'text-gray-300',
      )
    })

    // Apps that disable Tailwind preflight (cypress-services) get the CSS
    // initial border (style `none`, width `medium`), so each divider must set
    // its own style and widths to draw a 1px line.
    it('draws both dividers as a 1px line without Tailwind preflight', () => {
      mount(
        <div data-no-preflight="">
          <style>{`:where([data-no-preflight]) *::after { border-style: none; border-width: medium; }`}</style>
          <RunResults
            runStatus={{ ...runStatus, branch: 'develop' }}
            passed={22}
            flaky={2}
          />
        </div>,
      )
      const dividers = [
        () => cy.get('[data-cy="run-status-build-number"]').parent(),
        () => cy.get('[data-cy="total-flaky"]'),
      ]
      dividers.forEach((get) => {
        get().then(($el) => {
          const after = getComputedStyle($el[0], '::after')
          expect(after.borderRightStyle).to.eq('solid')
          expect(after.borderRightWidth).to.eq('1px')
          expect(after.borderTopWidth).to.eq('0px')
          expect(after.borderBottomWidth).to.eq('0px')
          expect(after.borderLeftWidth).to.eq('0px')
        })
      })
    })

    it('keeps pill overrides in step on re-render', () => {
      const story = (props: Partial<RunResultsProps>) => (
        <RunResults passed={3} failed={1} {...props} />
      )
      mount(
        story({
          pillClassName: 'bg-gray-900',
          runStatus: { ...runStatus, pillClassName: 'bg-white' },
        }),
      ).then(({ rerender }) => {
        cy.get('[data-cy="run-results"] ul')
          .should('have.class', 'bg-gray-900')
          .and('not.have.class', 'bg-white')
        cy.get('[data-cy="run-status"]')
          .should('have.class', 'bg-white')
          .and('not.have.class', 'bg-gray-50')
        rerender(
          story({
            theme: 'dark',
            pillClassName: 'bg-transparent',
            runStatus: {
              ...runStatus,
              variant: 'link',
              pillClassName: 'bg-gray-800',
            },
          }),
        )
        cy.get('[data-cy="run-results"] ul')
          .should('have.class', 'bg-transparent')
          .and('not.have.class', 'bg-gray-900')
          .and('not.have.class', 'bg-gray-1000')
        cy.get('[data-cy="run-status"]')
          .should('have.class', 'bg-gray-800')
          .and('not.have.class', 'bg-white')
          .and('have.class', RunStatusHoverBorderClasses[runStatus.status])
        rerender(story({ theme: 'dark', runStatus }))
        cy.get('[data-cy="run-results"] ul')
          .should('have.class', 'bg-gray-1000')
          .and('not.have.class', 'bg-transparent')
        cy.get('[data-cy="run-status"]')
          .should('not.have.class', 'bg-gray-800')
          .and('not.have.class', RunStatusHoverBorderClasses[runStatus.status])
      })
    })

    it('merges runStatus.pillClassName over the theme', () => {
      mountStory({ runStatus: { ...runStatus, pillClassName: 'bg-white' } })
      cy.get('[data-cy="run-status"]')
        .should('have.class', 'bg-white')
        .and('not.have.class', 'bg-gray-50')
    })

    // cypress/support/component.ts spies on console.warn and fails any test
    // that warns, so this reads that spy and clears it.
    it('skips the pill and warns once for an unknown status', () => {
      const unknown = {
        buildNumber: 1,
        status: 'queued',
      } as unknown as RunResultsProps['runStatus']
      mountStory({ runStatus: unknown })
      cy.get('[data-cy="run-results"]').should('not.exist')
      mountStory({ runStatus: unknown, passed: 3 })
      cy.get('[data-cy="run-status"]').should('not.exist')
      cy.get('[data-cy="total-passed"]').should('exist')
      cy.window().then((win) => {
        const warn = win.console.warn as unknown as sinon.SinonSpy
        expect(warn).to.have.been.calledOnce
        expect(warn).to.have.been.calledWithMatch(/status="queued"/)
        warn.resetHistory()
      })
    })

    it('renders every status in both themes and variants', () => {
      mount(
        <div className="flex flex-col gap-4">
          {(['light', 'dark'] as const).map((theme) => (
            <div
              key={theme}
              className={theme === 'dark' ? 'bg-gray-1000 p-4' : 'p-4'}
            >
              {(['base', 'link'] as const).map((variant) => (
                <div key={variant} className="mb-2 flex flex-wrap gap-2">
                  {RunStatusKeys.map((status, i) => (
                    <RunResults
                      key={status}
                      theme={theme}
                      runStatus={{
                        buildNumber: 460 + i,
                        status,
                        variant,
                        branch: i === 0 ? 'develop' : undefined,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>,
      )
      cy.get('[data-cy="run-status"]').should(
        'have.length',
        RunStatusKeys.length * 4,
      )
      cy.percySnapshot('RunResults run-status pill - react')
    })

    it('truncates a long branch name', () => {
      mountStory({
        runStatus: {
          ...runStatus,
          branch: 'feature/a-very-long-branch-name-that-keeps-going-and-going',
        },
      })
      cy.get('[data-cy="run-status-branch"]')
        .should('have.class', 'truncate')
        .invoke('outerWidth')
        .should('be.lte', 260)
    })
  })
})

/// <reference types="cypress" />
import * as React from 'react'
import { mount } from 'cypress/react'
import { RunResults } from './RunResults'
import a11yAssertions from '../a11y-assertions'
import type { RunResultsProps } from '@cypress-design/constants-runresults'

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
        showTooltip={false}
        runStatus={props.runStatus}
      />
    </div>,
  )
}

describe('<RunResults /> React — Accessibility', () => {
  a11yAssertions(mountStory, 'react')

  describe('run-status pill', () => {
    it('names #N with the status, with and without a link', () => {
      mountStory({ runStatus: { buildNumber: 468, status: 'timedOut' } })
      cy.get('[data-cy="run-status-build-number"]').should(
        'have.text',
        'Timed out run #468',
      )
      cy.get('[data-cy="run-status"]').should('have.attr', 'title', 'Timed out')

      mountStory({
        runStatus: { buildNumber: 468, status: 'passed', href: '#run-468' },
      })
      cy.get('[data-cy="run-status-link"]').should(
        'have.text',
        'Passed run #468',
      )
      cy.get('[data-cy="run-status-link"]').should(
        'not.have.attr',
        'aria-label',
      )
    })

    it('names the branch', () => {
      mountStory({
        runStatus: { buildNumber: 468, status: 'passed', branch: 'develop' },
      })
      cy.get('[data-cy="run-status-branch"]').should(
        'have.text',
        'Branch develop',
      )
    })

    it('has nothing focusable without href, and never a focusable branch', () => {
      mountStory({
        runStatus: {
          buildNumber: 468,
          status: 'passed',
          branch: 'develop',
          variant: 'link',
        },
      })
      cy.get('[data-cy="run-status"]')
        .find('a, button, [tabindex]')
        .should('not.exist')

      mountStory({
        runStatus: {
          buildNumber: 468,
          status: 'passed',
          branch: 'develop',
          href: '#run-468',
        },
      })
      cy.get('[data-cy="run-status"]').find('a').should('have.length', 1)
      cy.get('[data-cy="run-status-branch"]')
        .closest('a, button, [tabindex]')
        .should('not.exist')
    })

    it('puts the linked #N in the tab order ahead of the linked stats', () => {
      mountStory({
        runStatus: { buildNumber: 468, status: 'passed', href: '#run-468' },
        passed: 22,
        links: { passed: '#passed' },
      })
      cy.document().then((doc) => {
        doc
          .querySelectorAll('[data-cy="sentinel-before-pill"]')
          .forEach((n) => n.remove())
        const btn = doc.createElement('button')
        btn.setAttribute('data-cy', 'sentinel-before-pill')
        btn.textContent = 'sentinel'
        doc.body.insertBefore(btn, doc.body.firstChild)
      })
      cy.get('[data-cy="sentinel-before-pill"]').focus()
      cy.realPress('Tab')
      cy.focused()
        .should('have.attr', 'data-cy', 'run-status-link')
        .and('have.class', 'focus-visible:outline-indigo-500')
      cy.realPress('Tab')
      cy.focused().should('have.attr', 'data-cy', 'link-passed')
      cy.percySnapshot('RunResults focused run-status link - react')
    })
  })
})

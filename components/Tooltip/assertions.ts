/// <reference types="cypress" />

// Floating UI positions tooltips asynchronously and React renders them at the
// document's top-left corner until it does, so a snapshot taken too early
// shows every tooltip stacked in the corner. Compare in document coordinates:
// focusing a trigger can scroll the page, which moves that corner on screen.
export function waitForTooltipsToPosition(): void {
  cy.get('[role="tooltip"]').should(($tooltips) => {
    $tooltips.each((_, tooltip) => {
      const win = tooltip.ownerDocument.defaultView!
      const { top, left } = tooltip.getBoundingClientRect()
      const atOrigin = top + win.scrollY === 0 && left + win.scrollX === 0
      expect(atOrigin, 'tooltip still at the document origin').to.equal(false)
    })
  })
}

// A closed tooltip is unmounted, and `should('not.be.visible')` fails on an
// element that doesn't exist
function isTooltipShown(text: string): boolean {
  const tooltip = Cypress.$('[role="tooltip"]')
    .filter((_, el) => el.textContent?.includes(text) ?? false)
    .get(0)
  return !!tooltip && Cypress.dom.isVisible(tooltip)
}

function shouldShowTooltip(text: string, shown = true): void {
  cy.wrap(null).should(() => {
    expect(isTooltipShown(text), `tooltip "${text}" shown`).to.equal(shown)
  })
}

function moveMouseAway(): void {
  cy.get('body').realMouseMove(790, 790, { position: 'topLeft' })
}

export default function assertions(
  mountStory: (options?: any) => void,
  fw: 'react' | 'vue',
): void {
  it('renders', () => {
    mountStory()

    cy.contains('[tabindex="0"]', 'Hover Me (dynamic: )').focus()
    cy.contains('PopovDyn').should('be.visible')
    waitForTooltipsToPosition()
    cy.percySnapshot()
    ;['top', 'right', 'bottom', 'left', 'top-start'].forEach((placement) => {
      cy.contains('[tabindex="0"]', `Hover Me (${placement})`).focus()
      cy.contains(`Popover (${placement})`).should('be.visible')
      waitForTooltipsToPosition()
      cy.percySnapshot(`tooltip-light-${placement}-${fw}`)
    })
  })

  it('renders disabled', () => {
    mountStory({ disabled: true })

    cy.contains('[tabindex="0"]', 'Hover Me (dynamic: )').focus()
    cy.contains('PopovDyn').should('not.to.exist')
  })

  it('renders dark', () => {
    mountStory({ color: 'dark' })

    cy.contains('[tabindex="0"]', 'Hover Me (dynamic: )').focus()
    cy.contains('PopovDyn').should('be.visible')
    waitForTooltipsToPosition()
    cy.percySnapshot()
    ;['top', 'right', 'bottom', 'left', 'top-start'].forEach((placement) => {
      cy.contains('[tabindex="0"]', `Hover Me (${placement})`).focus()
      cy.contains(`Popover (${placement})`).should('be.visible')
      waitForTooltipsToPosition()
      cy.percySnapshot(`tooltip-dark-${placement}-${fw}`)
    })
  })

  it('shifts when overflowing', () => {
    mountStory({ single: true })
    cy.contains('[tabindex="0"]', 'Lorem ipsum').focus()
    cy.contains('div', 'popit: Lorem ipsum').then(($el) => {
      const { left } = $el[0].getBoundingClientRect()
      expect(left).to.be.greaterThan(0)
    })
  })

  it('points the arrow at the reference after shifting', () => {
    mountStory({ single: true, placement: 'bottom' })
    cy.contains('[tabindex="0"]', 'Lorem ipsum').focus()
    cy.contains('div', 'popit: Lorem ipsum').should('be.visible')
    waitForTooltipsToPosition()
    cy.get('[role="tooltip"] svg').should(($arrow) => {
      const reference = Cypress.$('[tabindex="0"]')[0].getBoundingClientRect()
      const tooltip = $arrow
        .closest('[role="tooltip"]')[0]
        .getBoundingClientRect()
      const arrow = $arrow[0].getBoundingClientRect()
      expect(
        tooltip.left + tooltip.width / 2,
        'tooltip shifted off center',
      ).not.to.be.closeTo(reference.left + reference.width / 2, 2)
      expect(arrow.left + arrow.width / 2).to.be.closeTo(
        reference.left + reference.width / 2,
        2,
      )
    })
  })
}

// Features the deprecated Vue package doesn't have, so only the React spec
// runs these
export function behaviorAssertions(mountStory: (options?: any) => void): void {
  describe('delay', () => {
    it('waits for the open delay before showing on hover', () => {
      cy.clock()
      mountStory({ single: true, delay: { open: 500 } })
      cy.contains('[tabindex="0"]', 'Lorem ipsum').realHover()
      cy.tick(400)
      shouldShowTooltip('popit:', false)
      cy.tick(100)
      shouldShowTooltip('popit:')
    })

    it('waits for the close delay before hiding', () => {
      cy.clock()
      mountStory({ single: true, delay: { close: 300 } })
      cy.contains('[tabindex="0"]', 'Lorem ipsum').realHover()
      shouldShowTooltip('popit:')
      moveMouseAway()
      cy.tick(200)
      shouldShowTooltip('popit:')
      cy.tick(100)
      shouldShowTooltip('popit:', false)
    })

    it('applies a number to both open and close', () => {
      cy.clock()
      mountStory({ single: true, delay: 200 })
      cy.contains('[tabindex="0"]', 'Lorem ipsum').realHover()
      cy.tick(150)
      shouldShowTooltip('popit:', false)
      cy.tick(50)
      shouldShowTooltip('popit:')
      moveMouseAway()
      cy.tick(150)
      shouldShowTooltip('popit:')
      cy.tick(50)
      shouldShowTooltip('popit:', false)
    })

    it('cancels a pending open when the pointer leaves', () => {
      cy.clock()
      mountStory({ single: true, delay: { open: 500 } })
      cy.contains('[tabindex="0"]', 'Lorem ipsum').realHover()
      cy.tick(300)
      moveMouseAway()
      cy.tick(500)
      shouldShowTooltip('popit:', false)
    })

    it('opens immediately on keyboard focus', () => {
      cy.clock()
      mountStory({ single: true, delay: 1000 })
      cy.contains('[tabindex="0"]', 'Lorem ipsum').focus()
      shouldShowTooltip('popit:')
    })
  })

  it('keeps an interactive tooltip open while the pointer moves between it and the trigger', () => {
    cy.clock()
    mountStory({
      single: true,
      placement: 'bottom',
      interactive: true,
      delay: { open: 500 },
    })
    cy.contains('[tabindex="0"]', 'Lorem ipsum').realHover()
    cy.tick(500)
    shouldShowTooltip('popit:')
    cy.contains('div', 'popit: Lorem ipsum').realHover()
    shouldShowTooltip('popit:')
    cy.contains('[tabindex="0"]', 'Lorem ipsum').realHover()
    shouldShowTooltip('popit:')
  })

  it('keeps an interactive tooltip open while the pointer crosses the gap to it', () => {
    cy.clock()
    mountStory({ single: true, placement: 'bottom', interactive: true })
    cy.contains('[tabindex="0"]', 'Lorem ipsum').as('trigger').realHover()
    shouldShowTooltip('popit:')
    cy.get('@trigger').then(($trigger) => {
      const { width, height } = $trigger[0].getBoundingClientRect()
      const x = width / 2
      // Bottom edge of the trigger, the 16px gap, then inside the tooltip
      cy.wrap($trigger)
        .realMouseMove(x, height - 2, { position: 'topLeft' })
        .realMouseMove(x, height + 8, { position: 'topLeft' })
        .realMouseMove(x, height + 40, { position: 'topLeft' })
    })
    cy.tick(1000)
    shouldShowTooltip('popit:')
  })

  it('hides an interactive tooltip on Escape while the pointer is inside it', () => {
    mountStory({ single: true, placement: 'bottom', interactive: true })
    cy.contains('[tabindex="0"]', 'Lorem ipsum').focus()
    shouldShowTooltip('popit:')
    cy.contains('div', 'popit: Lorem ipsum').realHover()
    cy.realPress('Escape')
    shouldShowTooltip('popit:', false)
  })

  it('hides the arrow', () => {
    mountStory({ single: true, placement: 'bottom', hideArrow: true })
    cy.contains('[tabindex="0"]', 'Lorem ipsum').focus()
    shouldShowTooltip('popit:')
    waitForTooltipsToPosition()
    cy.get('[role="tooltip"] svg').should('not.exist')
    cy.percySnapshot('tooltip-hide-arrow-react')
  })
}

export interface GroupStoryOptions {
  delay?: number | { open?: number; close?: number }
  timeoutMs?: number
  /** Puts an interactive tooltip inside the popper of "Trigger One" */
  nested?: boolean
  /** Own delay for the tooltip on "Trigger Three" */
  memberDelay?: number | { open?: number; close?: number }
}

export const GROUP_ITEMS = ['One', 'Two', 'Three'] as const

export interface GroupStoryControls {
  /** Resolves once the change has rendered, so later `cy.tick` calls see it */
  setFirstDisabled: (disabled: boolean) => void | Promise<void>
  setFirstOpen: (open: boolean) => void | Promise<void>
}

// React only, like behaviorAssertions
export function groupAssertions(
  mountGroup: (options?: GroupStoryOptions) => GroupStoryControls,
): void {
  describe('Tooltip.Group', () => {
    it('keeps only one tooltip open at a time', () => {
      mountGroup()
      cy.contains('Trigger One').realHover()
      shouldShowTooltip('Tip One')
      cy.contains('Trigger Two').realHover()
      shouldShowTooltip('Tip Two')
      shouldShowTooltip('Tip One', false)
    })

    it('closes the open tooltip when another one gets keyboard focus', () => {
      mountGroup()
      cy.contains('[tabindex="0"]', 'Trigger One').focus()
      shouldShowTooltip('Tip One')
      cy.contains('[tabindex="0"]', 'Trigger Two').focus()
      shouldShowTooltip('Tip Two')
      shouldShowTooltip('Tip One', false)
    })

    it('skips the open delay while a tooltip in the group is open', () => {
      cy.clock()
      mountGroup({ delay: { open: 500, close: 200 } })
      cy.contains('Trigger One').realHover()
      cy.tick(400)
      shouldShowTooltip('Tip One', false)
      cy.tick(100)
      shouldShowTooltip('Tip One')
      cy.contains('Trigger Two').realHover()
      cy.tick(1)
      shouldShowTooltip('Tip Two')
      shouldShowTooltip('Tip One', false)
    })

    it('waits for the open delay again once the group has closed', () => {
      cy.clock()
      mountGroup({ delay: { open: 500, close: 200 } })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      moveMouseAway()
      cy.tick(200)
      shouldShowTooltip('Tip One', false)
      cy.contains('Trigger Two').realHover()
      cy.tick(400)
      shouldShowTooltip('Tip Two', false)
      cy.tick(100)
      shouldShowTooltip('Tip Two')
    })

    it("uses a tooltip's own delay over the group's", () => {
      cy.clock()
      mountGroup({ delay: { open: 500 }, memberDelay: { open: 100 } })
      cy.contains('Trigger Three').realHover()
      cy.tick(50)
      shouldShowTooltip('Tip Three', false)
      cy.tick(50)
      shouldShowTooltip('Tip Three')
    })

    it("skips a tooltip's own open delay while another in the group is open", () => {
      cy.clock()
      mountGroup({ delay: { open: 500 }, memberDelay: { open: 1000 } })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      cy.contains('Trigger Three').realHover()
      cy.tick(1)
      shouldShowTooltip('Tip Three')
      shouldShowTooltip('Tip One', false)
    })

    it('returns to the full open delay after the open tooltip is disabled', () => {
      cy.clock()
      const story = mountGroup({ delay: { open: 500 } })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      cy.then(() => story.setFirstDisabled(true))
      shouldShowTooltip('Tip One', false)
      cy.contains('Trigger Two').realHover()
      cy.tick(400)
      shouldShowTooltip('Tip Two', false)
      cy.tick(100)
      shouldShowTooltip('Tip Two')
    })

    it('stays out of the group when disabled while waiting to open', () => {
      cy.clock()
      const story = mountGroup({ delay: { open: 500 } })
      cy.contains('Trigger One').realHover()
      cy.tick(300)
      cy.then(() => story.setFirstDisabled(true))
      cy.tick(200)
      shouldShowTooltip('Tip One', false)
      cy.contains('Trigger Two').realHover()
      cy.tick(400)
      shouldShowTooltip('Tip Two', false)
      cy.tick(100)
      shouldShowTooltip('Tip Two')
    })

    it('still lets the group reset after a closed tooltip is forced open', () => {
      cy.clock()
      const story = mountGroup({ delay: { open: 500 }, timeoutMs: 1000 })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      moveMouseAway()
      cy.then(() => story.setFirstOpen(true))
      cy.tick(1001)
      cy.contains('Trigger Two').realHover()
      cy.tick(400)
      shouldShowTooltip('Tip Two', false)
      cy.tick(100)
      shouldShowTooltip('Tip Two')
    })

    it('does not reopen a disabled tooltip when it is enabled again', () => {
      const story = mountGroup()
      cy.contains('Trigger One').realHover()
      shouldShowTooltip('Tip One')
      cy.then(() => story.setFirstDisabled(true))
      shouldShowTooltip('Tip One', false)
      moveMouseAway()
      cy.then(() => story.setFirstDisabled(false))
      shouldShowTooltip('Tip One', false)
    })

    it('leaves the group when the current tooltip is forced open', () => {
      cy.clock()
      const story = mountGroup({ delay: { open: 500 } })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      cy.then(() => story.setFirstOpen(true))
      moveMouseAway()
      cy.contains('Trigger Two').realHover()
      cy.tick(400)
      shouldShowTooltip('Tip Two', false)
      cy.tick(100)
      shouldShowTooltip('Tip Two')
    })

    it("doesn't add a tooltip inside a member's popper to the group", () => {
      mountGroup({ nested: true })
      cy.contains('Trigger One').realHover()
      shouldShowTooltip('Tip One')
      cy.contains('Nested trigger').realHover()
      shouldShowTooltip('Nested tip')
      shouldShowTooltip('Tip One')
    })

    it('keeps opening at once for timeoutMs after the last tooltip closes', () => {
      cy.clock()
      mountGroup({ delay: { open: 500 }, timeoutMs: 1000 })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      moveMouseAway()
      shouldShowTooltip('Tip One', false)
      cy.tick(500)
      cy.contains('Trigger Two').realHover()
      cy.tick(1)
      shouldShowTooltip('Tip Two')
    })

    it("skips a tooltip's own open delay during timeoutMs too", () => {
      cy.clock()
      mountGroup({
        delay: { open: 500 },
        timeoutMs: 1000,
        memberDelay: { open: 800 },
      })
      cy.contains('Trigger One').realHover()
      cy.tick(500)
      shouldShowTooltip('Tip One')
      moveMouseAway()
      shouldShowTooltip('Tip One', false)
      cy.tick(500)
      cy.contains('Trigger Three').realHover()
      cy.tick(1)
      shouldShowTooltip('Tip Three')
    })
  })
}

/// <reference types="cypress" />

import * as React from 'react'
import { flushSync } from 'react-dom'
import { mount } from 'cypress/react'
import { FloatingDelayGroup, type Placement } from '@floating-ui/react'
import assertions, {
  behaviorAssertions,
  GROUP_ITEMS,
  groupAssertions,
  waitForTooltipsToPosition,
  type GroupStoryOptions,
} from '../assertions'
import Tooltip, { type TooltipDelay } from './Tooltip'
import Modal from '../../Modal/react/Modal'

// `be.visible` doesn't account for the top layer: a tooltip under an open
// modal passes it. Hit-test the tooltip's center instead.
function shouldBeOnTop(text: string): void {
  cy.contains('[role="tooltip"]', text).should(($tooltip) => {
    const tooltip = $tooltip.get(0)
    const { left, top, width, height } = tooltip.getBoundingClientRect()
    const hit = tooltip.ownerDocument.elementFromPoint(
      left + width / 2,
      top + height / 2,
    )
    expect(tooltip.contains(hit), 'tooltip is the topmost element').to.equal(
      true,
    )
  })
}

const TooltipStoryMulti = ({
  color = 'light',
  placement,
  disabled,
  tabindex = 0,
}: {
  color?: 'light' | 'dark'
  placement?: Placement
  disabled?: boolean
  tabindex?: number
} = {}) => (
  <div className="center flex flex-col items-center gap-20">
    <Tooltip
      className="w-1/2 bg-red-200 p-4"
      popper={<div className="bg-jade-200 p-4 text-gray-800">PopovDyn</div>}
      color={color}
      placement={placement}
      tabIndex={tabindex}
      disabled={disabled}
    >
      <div>Hover Me (dynamic: {placement?.toString()})</div>
    </Tooltip>
    <Tooltip
      className="w-1/2 bg-red-200 p-4"
      popper={
        <div className="flex h-[200px] items-center justify-center">Popov</div>
      }
      color={color}
      placement="top"
      forcePlacement
    >
      <div>Force Placement to the top</div>
    </Tooltip>
    <Tooltip
      className="w-1/2 bg-red-200 p-4"
      popper={<div>PopovInt</div>}
      color={color}
      placement={placement}
      interactive
    >
      <div>Interactive {placement?.toString()}</div>
    </Tooltip>
    {(['top', 'right', 'bottom', 'left', 'top-start'] as const).map(
      (placement) => (
        <Tooltip
          className="w-1/2 bg-indigo-200 p-4"
          placement={placement}
          key={placement}
          color={color}
          tabIndex={tabindex}
          disabled={disabled}
          popper={
            <div className="bg-jade-200 p-4 text-gray-800">
              Popover ({placement})
            </div>
          }
        >
          <div>Hover Me ({placement})</div>
        </Tooltip>
      ),
    )}
  </div>
)

describe('Tooltip', { viewportHeight: 800, viewportWidth: 800 }, () => {
  function mountStory(
    options: {
      single?: boolean
      delay?: TooltipDelay
      hideArrow?: boolean
      interactive?: boolean
    } & Parameters<typeof TooltipStoryMulti>[0] = {},
  ) {
    const { single, tabindex = 0, ...rest } = options
    if (single) {
      mount(
        <Tooltip
          {...rest}
          tabIndex={tabindex}
          popper={
            <div className="w-[300px]">
              popit: Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Quisquam, voluptatum.
            </div>
          }
          className="m-4 w-[150px] bg-red-300 p-4"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
          voluptatum.
        </Tooltip>,
      )
    } else {
      mount(<TooltipStoryMulti {...rest} tabindex={tabindex} />)
    }
  }

  assertions(mountStory, 'react')
  behaviorAssertions(mountStory)

  groupAssertions(
    ({ memberDelay, nested, ...options }: GroupStoryOptions = {}) => {
      let setFirstDisabled: (disabled: boolean) => void = () => {}
      let setFirstOpen: (open: boolean) => void = () => {}
      const GroupStory = () => {
        const [firstDisabled, setDisabled] = React.useState(false)
        setFirstDisabled = setDisabled
        const [firstOpen, setOpen] = React.useState(false)
        setFirstOpen = setOpen
        return (
          <div className="m-4 flex flex-col gap-20">
            <Tooltip.Group {...options}>
              {GROUP_ITEMS.map((item) => (
                <Tooltip
                  key={item}
                  className="w-40 bg-indigo-200 p-4"
                  placement="right"
                  tabIndex={0}
                  disabled={item === 'One' && firstDisabled}
                  open={item === 'One' && firstOpen}
                  delay={item === 'Three' ? memberDelay : undefined}
                  interactive={nested && item === 'One'}
                  popper={
                    nested && item === 'One' ? (
                      <div>
                        Tip One
                        <Tooltip
                          className="inline-block p-2"
                          placement="bottom"
                          popper="Nested tip"
                        >
                          Nested trigger
                        </Tooltip>
                      </div>
                    ) : (
                      `Tip ${item}`
                    )
                  }
                >
                  Trigger {item}
                </Tooltip>
              ))}
            </Tooltip.Group>
          </div>
        )
      }
      mount(<GroupStory />)
      // Render the change now, then wait a task for the updates its effects
      // schedule. cy.clock fakes timers and animation frames, not MessageChannel.
      const update = (apply: () => void) => {
        flushSync(apply)
        return new Promise<void>((resolve) => {
          const channel = new MessageChannel()
          channel.port1.onmessage = () => resolve()
          channel.port2.postMessage(null)
        })
      }
      return {
        setFirstDisabled: (disabled) =>
          update(() => setFirstDisabled(disabled)),
        setFirstOpen: (open) => update(() => setFirstOpen(open)),
      }
    },
  )

  it("stays out of a consumer's own FloatingDelayGroup", () => {
    mount(
      <div className="m-4 flex flex-col gap-20">
        <FloatingDelayGroup delay={0}>
          {GROUP_ITEMS.slice(0, 2).map((item) => (
            <Tooltip
              key={item}
              className="w-40 bg-indigo-200 p-4"
              placement="right"
              tabIndex={0}
              popper={`Tip ${item}`}
            >
              Trigger {item}
            </Tooltip>
          ))}
        </FloatingDelayGroup>
      </div>,
    )
    cy.contains('[tabindex="0"]', 'Trigger One').focus()
    cy.findByText('Tip One').should('be.visible')
    cy.contains('Trigger Two').realHover()
    cy.findByText('Tip Two').should('be.visible')
    cy.findByText('Tip One').should('be.visible')
  })

  it('open', () => {
    mount(
      <div className="text-center">
        <Tooltip
          className="m-16 inline-block border p-3"
          popper="should be visible"
          open
        >
          make sure its open
        </Tooltip>
      </div>,
    )
    cy.findByText('should be visible').should('be.visible')
  })

  it('arrowPadding', () => {
    mount(
      <div className="center flex flex-col items-center gap-20 bg-gray-1000">
        {(
          [
            'bottom-start',
            'bottom-end',
            'left-start',
            'left-end',
            'right-start',
            'right-end',
            'top-start',
            'top-end',
          ] as const
        ).map((placement) => (
          <Tooltip
            key={placement}
            className="w-1/2 bg-indigo-200 p-4"
            placement={placement}
            arrowPadding={1}
            open
            popper={<div className="bg-jade-200 p-4 text-gray-900">H</div>}
          >
            <div>Hover Me ({placement})</div>
          </Tooltip>
        ))}
      </div>,
    )

    waitForTooltipsToPosition()
    cy.percySnapshot()
  })

  it('shiftOptions', () => {
    mount(
      <div className="flex h-[400px] w-[200px] items-center justify-center">
        <Tooltip
          className="bg-indigo-200 p-4"
          placement="bottom"
          shiftOptions={{ padding: 50 }}
          open
          popper={
            <div className="bg-jade-200 p-4 text-gray-900">
              Custom shift padding of 50px
            </div>
          }
        >
          <div>Tooltip with custom shift padding</div>
        </Tooltip>
      </div>,
    )

    cy.findByText('Custom shift padding of 50px').should('be.visible')
  })

  it('offsetOptions', () => {
    mount(
      <div className="center flex flex-col items-center gap-40">
        <Tooltip
          className="bg-indigo-200 p-4"
          placement="bottom"
          offsetOptions={40}
          open
          popper={
            <div className="bg-jade-200 p-4 text-gray-900">Offset 40px</div>
          }
        >
          <div>Tooltip with offset 40px</div>
        </Tooltip>
        <Tooltip
          className="bg-red-200 p-4"
          placement="bottom"
          offsetOptions={5}
          open
          popper={
            <div className="bg-jade-200 p-4 text-gray-900">Offset 5px</div>
          }
        >
          <div>Tooltip with offset 5px</div>
        </Tooltip>
      </div>,
    )

    cy.findByText('Offset 40px').should('be.visible')
    cy.findByText('Offset 5px').should('be.visible')
    waitForTooltipsToPosition()
    cy.percySnapshot()
  })

  describe('inside an open modal dialog', () => {
    const ModalStory = ({ children }: { children: React.ReactNode }) => (
      <Modal show title="Tooltip in a modal">
        <div className="flex flex-col items-start gap-20 p-4">{children}</div>
      </Modal>
    )

    it('renders the tooltip in the dialog, above it', () => {
      mount(
        <ModalStory>
          <Tooltip className="inline-block" popper="Tip in modal">
            <button>Modal trigger</button>
          </Tooltip>
        </ModalStory>,
      )
      cy.get('dialog[open]').should('exist')
      cy.contains('button', 'Modal trigger').realHover()
      cy.contains('[role="tooltip"]', 'Tip in modal')
        .parent()
        .should('match', 'dialog')
      shouldBeOnTop('Tip in modal')
    })

    it('renders a tooltip forced open in the dialog', () => {
      mount(
        <ModalStory>
          <Tooltip className="inline-block" popper="Forced open" open>
            Forced trigger
          </Tooltip>
        </ModalStory>,
      )
      waitForTooltipsToPosition()
      shouldBeOnTop('Forced open')
    })

    const InteractiveStory = ({ onClick }: { onClick: () => void }) => (
      <ModalStory>
        <Tooltip
          className="inline-block"
          placement="bottom"
          interactive
          popper={<button onClick={onClick}>Action in tip</button>}
        >
          <button>Interactive trigger</button>
        </Tooltip>
      </ModalStory>
    )

    it('lets the pointer reach an interactive tooltip', () => {
      const onClick = cy.stub().as('clicked')
      mount(<InteractiveStory onClick={onClick} />)
      cy.contains('button', 'Interactive trigger').realHover()
      shouldBeOnTop('Action in tip')
      cy.contains('button', 'Action in tip').realHover()
      cy.contains('button', 'Action in tip').realClick()
      cy.get('@clicked').should('have.been.calledOnce')
      cy.get('dialog[open]').should('exist')
    })

    it('lets the keyboard reach an interactive tooltip', () => {
      const onClick = cy.stub().as('clicked')
      mount(<InteractiveStory onClick={onClick} />)
      cy.get('button[aria-label="Close"]').focus()
      cy.realPress('Tab')
      cy.contains('button', 'Interactive trigger').should('have.focus')
      shouldBeOnTop('Action in tip')
      cy.realPress('Tab')
      cy.contains('button', 'Action in tip').should('have.focus')
      cy.realPress('Enter')
      cy.get('@clicked').should('have.been.calledOnce')
      cy.get('dialog[open]').should('exist')
    })

    it('keeps the modal open on a click in the part of a tooltip outside it', () => {
      const onClose = cy.stub().as('closed')
      const onClick = cy.stub().as('clicked')
      mount(
        <Modal show title="Tooltip in a modal" onClose={onClose}>
          <Tooltip
            className="inline-block"
            placement="bottom"
            interactive
            open
            popper={
              <button className="h-40" onClick={onClick}>
                Overflowing action
              </button>
            }
          >
            <button>Overflow trigger</button>
          </Tooltip>
        </Modal>,
      )
      waitForTooltipsToPosition()
      cy.contains('button', 'Overflowing action').then(($button) => {
        const dialog = Cypress.$('dialog').get(0).getBoundingClientRect()
        expect($button.get(0).getBoundingClientRect().bottom).to.be.greaterThan(
          dialog.bottom,
        )
      })
      cy.contains('button', 'Overflowing action').realClick({
        position: 'bottom',
      })
      cy.get('@clicked').should('have.been.calledOnce')
      cy.get('@closed').should('not.have.been.called')
    })

    it('keeps one tooltip of a group open at a time', () => {
      mount(
        <ModalStory>
          <Tooltip.Group delay={{ open: 500 }}>
            {GROUP_ITEMS.slice(0, 2).map((item) => (
              <Tooltip
                key={item}
                className="inline-block"
                placement="right"
                popper={`Tip ${item}`}
              >
                <button>Trigger {item}</button>
              </Tooltip>
            ))}
          </Tooltip.Group>
        </ModalStory>,
      )
      cy.clock()
      cy.contains('button', 'Trigger One').realHover()
      cy.tick(400)
      cy.contains('Tip One').should('not.exist')
      cy.tick(100)
      shouldBeOnTop('Tip One')
      cy.contains('button', 'Trigger Two').realHover()
      cy.tick(1)
      shouldBeOnTop('Tip Two')
      cy.contains('Tip One').should('not.exist')
    })

    it('hides the arrow', () => {
      mount(
        <ModalStory>
          <Tooltip className="inline-block" popper="No arrow" open hideArrow>
            Arrowless trigger
          </Tooltip>
        </ModalStory>,
      )
      shouldBeOnTop('No arrow')
      cy.contains('[role="tooltip"]', 'No arrow')
        .find('svg')
        .should('not.exist')
    })
  })

  it('renders in document.body outside a dialog', () => {
    mount(
      <Tooltip className="m-16 inline-block" popper="Body tip" open>
        Body trigger
      </Tooltip>,
    )
    cy.contains('[role="tooltip"]', 'Body tip')
      .should('have.css', 'position', 'absolute')
      .parent()
      .should('match', 'body')
    shouldBeOnTop('Body tip')
  })

  it('renders in portalContainer', () => {
    const Story = () => {
      const [container, setContainer] = React.useState<HTMLElement | null>(null)
      return (
        <div>
          <Tooltip
            className="m-16 inline-block"
            popper="Contained tip"
            portalContainer={container}
            open
          >
            Contained trigger
          </Tooltip>
          <div id="tooltip-container" ref={setContainer} />
        </div>
      )
    }
    mount(<Story />)
    cy.contains('[role="tooltip"]', 'Contained tip')
      .parent()
      .should('have.id', 'tooltip-container')
  })
})

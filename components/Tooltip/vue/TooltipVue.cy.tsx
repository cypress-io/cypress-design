/// <reference types="cypress" />
import { mount } from 'cypress/vue'
import { nextTick, ref } from 'vue'
import assertions, {
  GROUP_ITEMS,
  groupAssertions,
  waitForTooltipsToPosition,
  type GroupStoryOptions,
} from '../assertions'
import { ComponentProps } from '../../vue-utils'
import Tooltip from './Tooltip.vue'
import TooltipGroup from './TooltipGroup.vue'

const TooltipMulti = ({
  color = 'light',
  placement,
  tabindex = 0,
  disabled,
}: ComponentProps<typeof Tooltip> & { tabindex?: number } = {}) => (
  <div class="center flex flex-col items-center gap-20">
    <Tooltip
      class="w-1/2 bg-red-200 p-4"
      placement={placement}
      color={color}
      // @ts-expect-error TSX in volar has a tendency to be a bit wrong, this would work in a template
      tabindex={tabindex}
      disabled={disabled}
    >
      {{
        default: () => <div>Hover Me (dynamic: {placement?.toString()})</div>,
        popper: () => <div class="bg-jade-200 p-4 text-gray-800">PopovDyn</div>,
      }}
    </Tooltip>
    <Tooltip
      class="w-1/2 bg-red-200 p-4"
      color={color}
      placement="top"
      forcePlacement
    >
      {{
        default: () => <div>Force Placement to the top</div>,
        popper: () => (
          <div class="flex h-[200px] items-center justify-center">Popov</div>
        ),
      }}
    </Tooltip>
    <Tooltip
      class="w-1/2 bg-red-200 p-4"
      color={color}
      placement={placement}
      interactive
    >
      {{
        default: () => <div>Interactive {placement?.toString()}</div>,
        popper: () => <div>PopovInt</div>,
      }}
    </Tooltip>
    {(['top', 'right', 'bottom', 'left', 'top-start'] as const).map(
      (placement) => (
        <Tooltip
          class="w-1/2 bg-indigo-200 p-4"
          placement={placement}
          color={color}
          // @ts-expect-error TSX in volar has a tendency to be a bit wrong
          tabindex={tabindex}
          disabled={disabled}
        >
          {{
            default: () => <div>Hover Me ({placement})</div>,
            popper: () => (
              <div class="bg-jade-200 p-4 text-gray-900">
                Popover ({placement})
              </div>
            ),
          }}
        </Tooltip>
      ),
    )}
  </div>
)

describe('<Tooltip />', { viewportHeight: 800, viewportWidth: 800 }, () => {
  function mountStory(
    options: { single?: boolean } & Parameters<typeof TooltipMulti>[0] = {},
  ) {
    const { single, tabindex = 0, ...rest } = options
    if (single) {
      mount(() => (
        <Tooltip
          placement="bottom-start"
          {...rest}
          class="m-4 w-[150px] bg-red-300 p-4"
          // @ts-expect-error TSX in volar has a tendency to be a bit wrong, this would work in a template
          tabindex={tabindex}
        >
          {{
            default: () =>
              'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.',
            popper: () => (
              <div class="w-[300px]">
                popit: Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, voluptatum.
              </div>
            ),
          }}
        </Tooltip>
      ))
    } else {
      mount(() => <TooltipMulti {...rest} tabindex={tabindex} />)
    }
  }

  assertions(mountStory, 'vue')

  groupAssertions(({ memberDelay, ...options }: GroupStoryOptions = {}) => {
    const firstDisabled = ref(false)
    const firstOpen = ref(false)
    mount(() => (
      <div class="m-4 flex flex-col gap-20">
        <TooltipGroup {...options}>
          {GROUP_ITEMS.map((item) => (
            <Tooltip
              class="w-40 bg-indigo-200 p-4"
              placement="right"
              disabled={item === 'One' && firstDisabled.value}
              open={item === 'One' && firstOpen.value}
              delay={item === 'Three' ? memberDelay : undefined}
              // @ts-expect-error TSX in volar has a tendency to be a bit wrong
              tabindex={0}
            >
              {{
                default: () => `Trigger ${item}`,
                popper: () => `Tip ${item}`,
              }}
            </Tooltip>
          ))}
        </TooltipGroup>
      </div>
    ))
    return {
      setFirstDisabled: (disabled) => {
        firstDisabled.value = disabled
        return nextTick()
      },
      setFirstOpen: (open) => {
        firstOpen.value = open
        return nextTick()
      },
    }
  })

  it('keeps a delayed open pending when the parent re-renders', () => {
    cy.clock()
    const renders = ref(0)
    mount(() => (
      <Tooltip
        class="m-4 inline-block p-4"
        delay={{ open: 500 }}
        // A new object on every render, as an inline template binding is
        shiftOptions={{ padding: 16 + renders.value * 0 }}
      >
        {{
          default: () => 'trigger',
          popper: () => 'still opens',
        }}
      </Tooltip>
    ))
    cy.contains('trigger').realHover()
    cy.tick(300)
    cy.then(() => {
      renders.value++
      return nextTick()
    })
    cy.tick(200)
    cy.findByText('still opens').should('be.visible')
  })

  it('positions the arrow when hideArrow turns off while open', () => {
    const hideArrow = ref(true)
    mount(() => (
      <div class="text-center">
        <Tooltip
          class="m-16 inline-block border p-3"
          placement="bottom"
          hideArrow={hideArrow.value}
          open
        >
          {{
            default: () => 'trigger',
            popper: () => <div>arrow toggles</div>,
          }}
        </Tooltip>
      </div>
    ))
    cy.findByText('arrow toggles').should('be.visible')
    cy.get('[role="tooltip"] svg').should('not.exist')
    cy.then(() => {
      hideArrow.value = false
    })
    cy.get('[role="tooltip"] svg').should(($arrow) => {
      const reference = Cypress.$('.m-16')[0].getBoundingClientRect()
      const arrow = $arrow[0].getBoundingClientRect()
      expect(arrow.left + arrow.width / 2).to.be.closeTo(
        reference.left + reference.width / 2,
        2,
      )
    })
  })

  it('open', () => {
    mount(() => (
      <div class="text-center">
        <Tooltip class="m-16 inline-block border p-3" open>
          {{
            default: () => 'make sure its open',
            popper: () => <div>should be visible</div>,
          }}
        </Tooltip>
      </div>
    ))
    cy.findByText('should be visible').should('be.visible')
  })

  it('arrowPadding', () => {
    mount(() => (
      <div class="center flex flex-col items-center gap-20 bg-gray-1000">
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
            class="w-1/2 bg-indigo-200 p-4"
            placement={placement}
            arrowPadding={1}
            open
          >
            {{
              default: () => <div>Hover Me ({placement})</div>,
              popper: () => <div class="bg-jade-200 p-4 text-gray-900">H</div>,
            }}
          </Tooltip>
        ))}
      </div>
    ))

    waitForTooltipsToPosition()
    cy.percySnapshot()
  })

  it('shiftOptions', () => {
    mount(() => (
      <div class="flex h-[400px] w-[200px] items-center justify-center">
        <Tooltip
          class="bg-indigo-200 p-4"
          placement="bottom"
          shiftOptions={{ padding: 50 }}
          open
        >
          {{
            default: () => <div>Tooltip with custom shift padding</div>,
            popper: () => (
              <div class="bg-jade-200 p-4 text-gray-900">
                Custom shift padding of 50px
              </div>
            ),
          }}
        </Tooltip>
      </div>
    ))

    cy.findByText('Custom shift padding of 50px').should('be.visible')
  })

  it('offsetOptions', () => {
    mount(() => (
      <div class="center flex flex-col items-center gap-40">
        <Tooltip
          class="bg-indigo-200 p-4"
          placement="bottom"
          offsetOptions={40}
          open
        >
          {{
            default: () => <div>Tooltip with offset 40px</div>,
            popper: () => (
              <div class="bg-jade-200 p-4 text-gray-900">Offset 40px</div>
            ),
          }}
        </Tooltip>
        <Tooltip
          class="bg-red-200 p-4"
          placement="bottom"
          offsetOptions={5}
          open
        >
          {{
            default: () => <div>Tooltip with offset 5px</div>,
            popper: () => (
              <div class="bg-jade-200 p-4 text-gray-900">Offset 5px</div>
            ),
          }}
        </Tooltip>
      </div>
    ))

    cy.findByText('Offset 40px').should('be.visible')
    cy.findByText('Offset 5px').should('be.visible')
    waitForTooltipsToPosition()
    cy.percySnapshot()
  })
})

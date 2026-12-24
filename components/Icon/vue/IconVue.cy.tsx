import { ref } from 'vue'
import assertions from '../assertions'
import Icon, {
  IconDocumentBlank,
  IconObjectBookCode,
  IconBrowserWebkit,
  IconStatusSeverityLow,
  IconStatusSeverityMedium,
  IconStatusSeverityHigh,
  IconTechnologyLogoNextjs,
  IconTechnologyLogoVite,
  IconStatusRunningOutline,
} from './index'
import { mount } from 'cypress/vue'

describe('Icon', { viewportWidth: 80, viewportHeight: 80 }, () => {
  it('renders correctly', () => {
    mount(() => (
      <IconObjectBookCode
        fillColor="red-100"
        strokeColor="red-500"
        secondaryFillColor="indigo-100"
        secondaryStrokeColor="indigo-600"
      />
    ))
  })

  assertions((props) => {
    if (props.name) {
      return mount(() => <Icon {...props} />)
    }
    mount(() => <IconDocumentBlank {...props} class={props.class} />)
  })

  it('renders correctly with array classes', () => {
    mount(() => (
      <IconObjectBookCode
        class={[
          'text-red-100',
          'text-red-500',
          { 'text-indigo-100': true, 'text-indigo-600': true },
        ]}
        fillColor="red-100"
        strokeColor="red-500"
        secondaryFillColor="indigo-100"
        secondaryStrokeColor="indigo-600"
      />
    ))

    cy.get('svg')
      .should('have.class', 'text-red-100')
      .and('have.class', 'text-red-500')
  })

  it('renders multiple times an icon with defs with the generic Icon component', () => {
    mount(() => (
      <div class="p-2">
        <Icon name="browser-webkit" class="hidden h-16 w-16" />
        <Icon name="browser-webkit" class="h-16 w-16" />
      </div>
    ))
  })

  it('renders multiple times an icon with defs', () => {
    mount(() => (
      <div class="flex p-2">
        <IconBrowserWebkit class="hidden h-16 w-16" />
        <IconBrowserWebkit class="h-16 w-16" />
      </div>
    ))
  })

  it('when an icon is unmounted later', () => {
    cy.viewport(200, 100)
    const iconVisible = ref(true)
    mount(() => (
      <div class="flex p-2">
        {iconVisible.value ? <IconBrowserWebkit class="h-16 w-16" /> : null}
        <IconBrowserWebkit class="h-16 w-16" />
        <button onClick={() => (iconVisible.value = !iconVisible.value)}>
          toggle
        </button>
      </div>
    ))

    cy.get('button').click()
    // the svg defs should have been transferred to the end of the body
    cy.get('svg').should('have.length', 2)
  })

  it('when an icon is hidden later', () => {
    cy.viewport(200, 100)
    const iconVisible = ref(true)
    mount(() => (
      <div class="flex p-2">
        <IconBrowserWebkit
          class={`h-16 w-16 ${iconVisible.value ? '' : 'hidden'}`}
        />
        <IconBrowserWebkit class="h-16 w-16" />
        <button onClick={() => (iconVisible.value = !iconVisible.value)}>
          toggle
        </button>
      </div>
    ))

    cy.get('button').click()
  })

  it('renders multiple times an icon with defs with the Icon component and toggle it', () => {
    cy.viewport(200, 200)
    const iconName = ref<'browser-edge' | 'browser-safari'>('browser-safari')
    mount(() => (
      <div class="flex h-screen flex-col items-center justify-center p-2">
        <Icon name={iconName.value} class="hidden h-16 w-16" />
        <Icon name={iconName.value} class="h-16 w-16" />
        <button
          onClick={() =>
            (iconName.value =
              iconName.value === 'browser-edge'
                ? 'browser-safari'
                : 'browser-edge')
          }
        >
          toggle
        </button>
      </div>
    ))

    cy.get('button').click()
  })

  it('renders a title element when passed an alt prop', () => {
    mount(() => <IconBrowserWebkit class="h-16 w-16" alt="This is a title" />)

    cy.get('svg title').should('have.text', 'This is a title')
  })

  it('renders class passed only once', () => {
    mount(() => <IconBrowserWebkit class="h-16 w-16" />)

    cy.get('svg[width="16"]').should('have.attr', 'class', 'h-16 w-16')
  })

  it('renders the severity icons with every color channel', () => {
    const colors = {
      strokeColor: 'red-600',
      fillColor: 'red-400',
      secondaryStrokeColor: 'gray-100',
    } as const
    mount(() => (
      <div data-cy="severity" class="flex gap-2 p-2">
        <IconStatusSeverityLow {...colors} />
        <IconStatusSeverityMedium {...colors} />
        <IconStatusSeverityHigh {...colors} />
      </div>
    ))

    cy.get('[data-cy="severity"] > svg')
      .should('have.length', 3)
      .each(($svg) => {
        cy.wrap($svg)
          .should('have.class', 'icon-dark-red-600')
          .and('have.class', 'icon-light-red-400')
          .and('have.class', 'icon-dark-secondary-gray-100')
      })
  })

  it('renders technology logos', { viewportWidth: 200 }, () => {
    mount(() => (
      <div class="flex gap-2 bg-gray-1000 p-2">
        <IconTechnologyLogoNextjs strokeColor="white" class="h-16 w-16" />
        <IconTechnologyLogoVite class="hidden h-16 w-16" />
        <IconTechnologyLogoVite class="h-16 w-16" />
      </div>
    ))

    cy.get('svg').first().should('have.class', 'icon-dark-white')
    cy.get('linearGradient').should('have.length.at.least', 2)
  })

  describe('animated icons', () => {
    const countAnimationSheets = (doc: Document) =>
      [...doc.adoptedStyleSheets, ...Array.from(doc.styleSheets)].filter(
        (sheet) =>
          Array.from(sheet.cssRules).some((rule) =>
            rule.cssText.includes('cy-icon-spin'),
          ),
      ).length

    it('animates the generic and per-icon components with one shared stylesheet', () => {
      mount(() => (
        <div data-testid="icons">
          <Icon name="status-running-outline" />
          <Icon name="status-failing-outline" size="24" />
          <IconStatusRunningOutline size="12" />
        </div>
      ))
      // The first instance of each name also renders a defs holder <svg>
      cy.get(
        '[data-testid="icons"] svg:not([data-cy-icon-unified-defs])',
      ).should('have.length', 3)
      cy.get('[data-testid="icons"] svg style').should('not.exist')
      cy.document().should((doc) => {
        expect(countAnimationSheets(doc)).to.eq(1)
        const animations = Array.from(
          doc.querySelectorAll('[data-testid="icons"] .cy-icon-spin'),
        ).flatMap((el) => el.getAnimations())
        expect(animations).to.have.length(3)
      })
    })
  })
})

/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import { IconActionPower } from '@cypress-design/react-icon'
import clsx from 'clsx'
import { CssVariantClassesTable } from '@cypress-design/constants-button'
import Button from './Button'
import ButtonStory from './Button.rootstory'
import assertions from '../assertions'

describe('<Button />', { viewportHeight: 600, viewportWidth: 1000 }, () => {
  it('should increment the value when clicking on the button', () => {
    mount(<Button onClick={cy.stub().as('onClick')}>Click Me</Button>)
    cy.get('button').click().click().click().click()
    cy.get('@onClick').its('callCount').should('eq', 4)
  })

  it('should increment the value when clicking on the button', () => {
    const SUT = () => {
      const [val, setVal] = React.useState(0)
      return (
        <div className="p-4">
          <div
            className="mb-4 inline-block rounded-full bg-jade-300 p-4 px-6"
            data-cy="counter"
          >
            {val}
          </div>
          <Button onClick={() => setVal(val + 1)}>increment</Button>
        </div>
      )
    }

    mount(<SUT />)
    cy.get('button').click().click().click().click()
    cy.get('[data-cy="counter"]').contains('4')
  })

  it('responsively handles `disabled` changes', () => {
    const SUT = () => {
      const [disabled, setDisabled] = React.useState(false)

      return (
        <div>
          <button data-cy="toggle" onClick={() => setDisabled(!disabled)}>
            Toggle
          </button>

          <Button data-cy="ds-button" disabled={disabled}>
            DS Button
          </Button>
          <button data-cy="html-button" disabled={disabled}>
            Base HTML Button
          </button>
        </div>
      )
    }

    mount(<SUT />)

    cy.findByTestId('html-button').should('not.be.disabled')
    cy.findByTestId('ds-button').should('not.be.disabled')

    // Click toggle button to update `ref` for `disabled` state
    cy.findByTestId('toggle').click()

    cy.findByTestId('html-button').should('be.disabled')
    cy.findByTestId('ds-button').should('be.disabled')
  })

  it('responsively handles attributes changes', () => {
    const SUT = () => {
      const [cyId, setCyId] = React.useState('ds-button')

      return (
        <div>
          <button data-cy="toggle" onClick={() => setCyId('ds-button-changed')}>
            Toggle
          </button>

          <Button data-cy={cyId}>DS Button</Button>
        </div>
      )
    }
    mount(<SUT />)

    // HTML & DS Buttons start off disabled
    cy.findByTestId('ds-button').should('have.text', 'DS Button')

    // Click toggle button to update `ref` for `disabled` state
    cy.findByTestId('toggle').click()

    // Base HTML button properly enables
    cy.findByTestId('ds-button-changed').should('have.text', 'DS Button')
  })

  it('responsively handles `href` changes', () => {
    const SUT = () => {
      const [cyHref, setCyHref] = React.useState('')

      return (
        <div className="p-4">
          <Button
            data-cy="toggle"
            className="mb-4"
            onClick={() => setCyHref('https://www.cypress.io')}
          >
            Toggle
          </Button>

          <Button href={cyHref}>DS Button</Button>
        </div>
      )
    }
    mount(<SUT />)

    cy.get('button').should('not.have.attr', 'href')

    cy.findByTestId('toggle').click()

    cy.get('a').should('have.attr', 'href', 'https://www.cypress.io')
  })

  it('uses the type as an attribute', () => {
    mount(<Button type="submit">Submit</Button>)

    cy.get('button').should('have.attr', 'type', 'submit')
  })

  describe('Disabled Variants', () => {
    it('should maintain dark-mode variants when disabled', () => {
      mount(
        <Button variant="red-dark-mode" disabled>
          Red Dark Mode
        </Button>,
      )

      // Check that the button maintains its variant
      cy.get('button').should('have.class', 'bg-red-500')
      cy.get('button').should('have.class', 'disabled:bg-gray-1000')
      cy.get('button').should('be.disabled')
    })

    it('should apply disabled variants for non-dark-mode buttons', () => {
      mount(
        <Button variant="white" disabled>
          White Button
        </Button>,
      )

      // Check that the button has the correct disabled variant
      cy.get('button').should('have.class', 'bg-white')
      cy.get('button').should('have.class', 'disabled:text-gray-500')
      cy.get('button').should('be.disabled')
    })

    it('should not modify special variants when disabled', () => {
      mount(
        <Button variant="outline-light" disabled>
          Outline Light
        </Button>,
      )

      // Check that the button has the correct disabled variant
      cy.get('button').should('have.class', 'text-indigo-500')
      cy.get('button').should('have.class', 'disabled:text-gray-500')
      cy.get('button').should('be.disabled')
    })
  })

  it('forwards the ref to the rendered button', () => {
    const ref = React.createRef<HTMLButtonElement | HTMLAnchorElement>()
    mount(<Button ref={ref}>Click Me</Button>)
    cy.get('button').then(($el) => {
      expect(ref.current).to.equal($el[0])
    })
  })

  it('forwards the ref to the rendered link', () => {
    const ref = React.createRef<HTMLButtonElement | HTMLAnchorElement>()
    mount(
      <Button ref={ref} href="#">
        Link
      </Button>,
    )
    cy.get('a').then(($el) => {
      expect(ref.current).to.equal($el[0])
    })
  })

  function luminance(color: string) {
    const [r, g, b] = color.match(/[\d.]+/g)!.map(Number)
    return [r, g, b]
      .map((v) => {
        const c = v / 255
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      })
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0)
  }

  function contrast(a: string, b: string) {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (light + 0.05) / (dark + 0.05)
  }

  // The first opaque background at or above the element
  function backgroundOf(element: Element | null): string {
    for (; element; element = element.parentElement) {
      const color = getComputedStyle(element).backgroundColor
      if (!/rgba\(.*, 0\)$|transparent/.test(color)) return color
    }
    return 'rgb(255, 255, 255)'
  }

  function assertSameDisabledLook(expectedId: string, actualId: string) {
    cy.findByTestId(expectedId).then(($expected) => {
      const expected = getComputedStyle($expected[0])
      cy.findByTestId(actualId).should(($actual) => {
        const actual = getComputedStyle($actual[0])
        for (const prop of ['color', 'border-color', 'cursor'] as const) {
          expect(actual.getPropertyValue(prop), prop).to.equal(
            expected.getPropertyValue(prop),
          )
        }
      })
    })
  }

  describe('loading', () => {
    function LoadingToggle({
      children,
      ...props
    }: React.ComponentProps<typeof Button>) {
      const [loading, setLoading] = React.useState(false)
      return (
        <div className="flex items-center gap-4 p-4">
          <button data-cy="toggle" onClick={() => setLoading(!loading)}>
            Toggle
          </button>
          <Button
            data-cy="ds-button"
            loading={loading}
            onClick={cy.stub().as('onClick')}
            {...props}
          >
            {children}
          </Button>
        </div>
      )
    }

    it('blocks the button and its handlers, keeping it focusable', () => {
      // Radix triggers and react-aria's usePress activate on pointer and key
      // events, not click
      mount(
        <LoadingToggle
          onPointerDown={cy.stub().as('onPointerDown')}
          onKeyDown={cy.stub().as('onKeyDown')}
          onFocus={cy.stub().as('onFocus')}
        >
          Save
        </LoadingToggle>,
      )
      cy.findByTestId('ds-button').should('not.have.attr', 'aria-disabled')
      cy.findByTestId('ds-button').should('not.have.attr', 'aria-busy')
      cy.findByTestId('toggle').click()
      cy.findByTestId('ds-button')
        .should('not.be.disabled')
        .and('have.attr', 'aria-disabled', 'true')
        .and('have.attr', 'aria-busy', 'true')
        // Keeps the variant's colors, so the indicator stays visible
        .and('have.class', 'bg-indigo-500')
        .and('have.css', 'cursor', 'not-allowed')
      cy.findByTestId('ds-button').realClick()
      cy.findByTestId('ds-button').focus()
      cy.realPress('Enter')
      cy.realPress('Space')
      cy.get('@onClick').should('not.have.been.called')
      cy.get('@onPointerDown').should('not.have.been.called')
      cy.get('@onKeyDown').should('not.have.been.called')
      cy.get('@onFocus').should('have.been.called')
      // Other keys still reach the handler, for arrow key navigation
      cy.realPress('ArrowRight')
      cy.get('@onKeyDown').should('have.been.calledOnce')
    })

    it('keeps a disabled variant natively disabled', () => {
      mount(
        <Button variant="disabled" loading>
          Save
        </Button>,
      )
      cy.get('button')
        .should('be.disabled')
        .and('have.attr', 'aria-busy', 'true')
    })

    it('keeps keyboard focus when a press starts loading', () => {
      const onSubmit = cy.stub().as('onSubmit')
      function SaveButton() {
        const [saving, setSaving] = React.useState(false)
        return (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              onSubmit()
              setSaving(true)
            }}
          >
            <Button type="submit" loading={saving}>
              Save
            </Button>
          </form>
        )
      }
      mount(<SaveButton />)
      cy.get('button').focus()
      cy.realPress('Enter')
      cy.get('button')
        .should('have.attr', 'aria-busy', 'true')
        .and('have.focus')
      cy.realPress('Enter')
      cy.get('@onSubmit').should('have.been.calledOnce')
    })

    it('centers the indicator over hidden content and keeps the width', () => {
      const onMount = cy.stub().as('onMount')
      function Label() {
        React.useEffect(() => onMount(), [])
        return <span>Save</span>
      }
      mount(
        <LoadingToggle>
          <IconActionPower className="mr-2" strokeColor="indigo-500" />
          <Label />
        </LoadingToggle>,
      )
      cy.findByTestId('ds-button')
        .invoke('outerWidth')
        .then((width) => {
          cy.findByTestId('toggle').click()
          cy.findByTestId('ds-button').invoke('outerWidth').should('eq', width)
        })
      cy.findByTestId('ds-button').should(($button) => {
        const [icon, indicator] = $button.find('svg').toArray()
        expect(getComputedStyle(icon).opacity).to.equal('0')
        expect(getComputedStyle($button.find('span')[0]).opacity).to.equal('0')
        expect(getComputedStyle(indicator).width).to.equal('16px')
        // Rotation moves the box's edges but not its center
        const buttonBox = $button[0].getBoundingClientRect()
        const box = indicator.getBoundingClientRect()
        expect(box.left + box.width / 2 - buttonBox.left).to.be.closeTo(
          buttonBox.width / 2,
          1,
        )
      })
      cy.findByRole('button', { name: 'Save' }).should('exist')
      // Toggling back doesn't remount the content
      cy.findByTestId('toggle').click()
      cy.findByTestId('ds-button').should('not.have.attr', 'aria-busy')
      cy.get('@onMount').should('have.been.calledOnce')
    })

    it('keeps the content as the accessible name', () => {
      mount(
        <div className="flex gap-4 p-4">
          <Button loading>
            <strong>Save</strong> changes
          </Button>
          <Button square loading>
            <IconActionPower aria-label="Power" role="img" />
          </Button>
        </div>,
      )
      cy.findByRole('button', { name: 'Save changes' }).should('exist')
      cy.findByRole('button', { name: 'Power' }).should('exist')
    })

    it('spins an indicator with at least 3:1 contrast in every variant', () => {
      // WCAG 1.4.11 asks 3:1 of graphics. Variants that are disabled by
      // design are inactive, which WCAG exempts.
      const variants = Object.keys(CssVariantClassesTable).filter(
        (v) => !v.includes('disabled'),
      ) as React.ComponentProps<typeof Button>['variant'][]
      mount(
        <div className="flex flex-wrap gap-2">
          {variants.map((v) => (
            <div
              key={v}
              className={clsx(
                'p-2',
                v!.includes('dark-mode') || v === 'outline-dark'
                  ? 'bg-gray-1000'
                  : 'bg-white',
              )}
            >
              <Button variant={v} loading>
                Save
              </Button>
            </div>
          ))}
        </div>,
      )
      cy.get('button').each(($button) => {
        const indicator = $button.find('svg')
        expect(indicator).to.have.class('animate-spin')
        expect(indicator.closest('[aria-hidden="true"]')).to.have.length(1)
        const arc = getComputedStyle(indicator.find('path')[0]).stroke
        expect(
          contrast(arc, backgroundOf($button[0])),
          $button.attr('class'),
        ).to.be.at.least(3)
      })
    })

    it('keeps a position the consumer set', () => {
      mount(
        <div className="relative h-24 w-96">
          <Button loading className="absolute right-2 top-2">
            Save
          </Button>
        </div>,
      )
      cy.get('button')
        .should('have.css', 'position', 'absolute')
        .find('svg')
        .should('be.visible')
    })

    it('blocks a loading link from navigating or calling onClick', () => {
      mount(
        // A clickable row around it doesn't get the click either
        <div onClick={cy.stub().as('rowOnClick')}>
          <Button
            href="#navigated"
            loading
            onClick={cy.stub().as('linkOnClick')}
          >
            Export
          </Button>
        </div>,
      )
      cy.get('a').should('have.attr', 'aria-busy', 'true').click()
      cy.get('@linkOnClick').should('not.have.been.called')
      cy.get('@rowOnClick').should('not.have.been.called')
      cy.location('hash').should('not.eq', '#navigated')
      // Nor from its context menu, which could open it in a new tab
      cy.get('a').then(($a) => {
        const win = $a[0].ownerDocument.defaultView!
        const menu = new win.MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
        })
        $a[0].dispatchEvent(menu)
        expect(menu.defaultPrevented, 'context menu prevented').to.equal(true)
      })
    })

    it('renders loading variants', () => {
      mount(
        <div className="flex flex-col gap-4 p-4">
          {(['20', '24', '32', '40', '48'] as const).map((size) => (
            <div key={size} className="flex items-center gap-4">
              <Button size={size} loading>
                <IconActionPower className="mr-2" />
                Save
              </Button>
              <Button size={size} variant="outline-light" loading>
                Save
              </Button>
              <div className="bg-gray-1000 p-2">
                <Button size={size} variant="outline-dark" loading>
                  Save
                </Button>
              </div>
            </div>
          ))}
        </div>,
      )
      cy.get('[aria-busy="true"]').should('have.length', 15)
      cy.percySnapshot()
    })
  })

  describe('asChild', () => {
    const RouterLink = React.forwardRef<
      HTMLAnchorElement,
      React.AnchorHTMLAttributes<HTMLAnchorElement> & {
        to: string
        navigate: (to: string) => void
      }
    >(function RouterLink({ to, navigate, onClick, ...rest }, ref) {
      return (
        <a
          {...rest}
          ref={ref}
          href={to}
          // Mirrors React Router's Link: its onClick prop runs first, and
          // a prevented click skips navigation
          onClick={(event) => {
            onClick?.(event)
            if (!event.defaultPrevented) {
              event.preventDefault()
              navigate(to)
            }
          }}
        />
      )
    })

    it('merges a function className and renders function children', () => {
      // Like React Router's NavLink, which passes { isActive } to both
      function NavLink({
        className,
        children,
        ...rest
      }: Omit<React.HTMLProps<HTMLAnchorElement>, 'className' | 'children'> & {
        className?: (state: { isActive: boolean }) => string
        children?: (state: { isActive: boolean }) => React.ReactNode
      }) {
        const state = { isActive: true }
        return (
          <a {...rest} className={className?.(state)}>
            {children?.(state)}
          </a>
        )
      }
      mount(
        <Button asChild variant="outline-indigo" loading={false}>
          <NavLink
            href="#runs"
            className={({ isActive }) => (isActive ? 'font-bold' : '')}
          >
            {({ isActive }) => (isActive ? 'Runs (active)' : 'Runs')}
          </NavLink>
        </Button>,
      )
      cy.get('a')
        .should('have.class', 'font-bold')
        .and('have.class', 'border-indigo-500')
        .and('have.text', 'Runs (active)')
    })

    it('leaves the child its own children unless it takes loading', () => {
      // A child that needs a string, which a wrapping fragment would break
      function Upper({ children }: { children: string }) {
        return <a href="#">{children.toUpperCase()}</a>
      }
      mount(
        <Button asChild>
          <Upper>runs</Upper>
        </Button>,
      )
      cy.get('a').should('have.text', 'RUNS')
    })

    it('shows the indicator when the child wraps its content', () => {
      function WrappingLink({
        children,
        ...rest
      }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
        return (
          <a {...rest}>
            <span data-cy="wrapper">{children}</span>
          </a>
        )
      }
      mount(
        <Button asChild variant="link" loading>
          <WrappingLink href="#">
            <IconActionPower className="mr-2" />
            Runs
          </WrappingLink>
        </Button>,
      )
      cy.findByTestId('wrapper').should('have.css', 'opacity', '1')
      cy.get('a').should(
        'have.css',
        'text-decoration-color',
        'rgba(0, 0, 0, 0)',
      )
      cy.get('a svg').first().should('have.css', 'opacity', '0')
      cy.get('a svg').last().should('be.visible')
    })

    it('gives a router link the button classes, refs, focus and click handling', () => {
      const ref = React.createRef<HTMLButtonElement | HTMLAnchorElement>()
      const childRef = React.createRef<HTMLAnchorElement>()
      mount(
        <div className="p-4">
          <button data-cy="before">Before</button>
          <Button
            asChild
            ref={ref}
            variant="outline-indigo"
            size="32"
            className="ml-2"
            data-cy="ds-link"
            onClick={cy.stub().as('buttonOnClick')}
          >
            <RouterLink
              ref={childRef}
              to="/runs"
              className="font-normal"
              navigate={cy.stub().as('navigate')}
            >
              Runs
            </RouterLink>
          </Button>
        </div>,
      )

      cy.get('button').should('have.length', 1)
      cy.findByTestId('ds-link')
        .should('match', 'a')
        .and('have.attr', 'href', '/runs')
        .and('have.class', 'border-indigo-500')
        .and('have.class', 'min-h-[32px]')
        .and('have.class', 'ml-2')
        .and('have.class', 'font-normal')
        .then(($link) => {
          expect(ref.current).to.equal($link[0])
          expect(childRef.current).to.equal($link[0])
          expect($link).not.to.have.attr('type')
          expect($link).not.to.have.attr('aria-disabled')
        })

      cy.findByTestId('before').focus()
      cy.realPress('Tab')
      cy.findByTestId('ds-link').should('have.focus')
      cy.realPress('Enter')
      cy.get('@navigate').should('have.been.calledOnceWith', '/runs')
      cy.get('@buttonOnClick').should('have.been.calledOnce')

      cy.findByTestId('ds-link').click()
      cy.get('@navigate').should('have.been.calledTwice')
      cy.get('@buttonOnClick').should('have.been.calledTwice')
    })

    it('keeps a native button child from submitting its form', () => {
      const onSubmit = cy.stub().as('onSubmit')
      mount(
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit()
          }}
        >
          <Button asChild onClick={cy.stub().as('onClick')}>
            <button>Toggle</button>
          </Button>
        </form>,
      )
      cy.get('button').should('have.attr', 'type', 'button').click()
      cy.get('@onClick').should('have.been.calledOnce')
      cy.get('@onSubmit').should('not.have.been.called')
    })

    it('styles a disabled router link like a disabled button', () => {
      mount(
        <div className="flex gap-4 p-4">
          <Button variant="outline-indigo" disabled data-cy="native">
            Runs
          </Button>
          <Button asChild variant="outline-indigo" disabled data-cy="link">
            <a href="#">Runs</a>
          </Button>
        </div>,
      )
      assertSameDisabledLook('native', 'link')
    })

    it('blocks a loading or disabled router link and its handlers', () => {
      mount(
        <div className="flex gap-4 p-4">
          {(['loading', 'disabled'] as const).map((state) => (
            <Button
              key={state}
              asChild
              loading={state === 'loading'}
              disabled={state === 'disabled'}
              data-cy={state}
              onClick={cy.stub().as(`${state}ButtonOnClick`)}
              onPointerDown={cy.stub().as(`${state}OnPointerDown`)}
            >
              <RouterLink
                to="/runs"
                navigate={cy.stub().as(`${state}Navigate`)}
                onKeyDown={cy.stub().as(`${state}OnKeyDown`)}
              >
                {state}
              </RouterLink>
            </Button>
          ))}
          <Button
            asChild
            loading
            data-cy="native"
            onClick={cy.stub().as('nativeOnClick')}
          >
            <button type="submit">Submit</button>
          </Button>
        </div>,
      )
      cy.findByTestId('loading').should('have.attr', 'aria-busy', 'true')
      cy.findByTestId('disabled').should('have.class', 'bg-gray-100')
      cy.findByTestId('disabled').should('not.have.attr', 'aria-busy')
      for (const state of ['loading', 'disabled']) {
        cy.findByTestId(state).should('have.attr', 'aria-disabled', 'true')
        cy.findByTestId(state).realClick()
        cy.findByTestId(state).focus()
        cy.realPress('Enter')
        cy.get(`@${state}Navigate`).should('not.have.been.called')
        cy.get(`@${state}ButtonOnClick`).should('not.have.been.called')
        cy.get(`@${state}OnPointerDown`).should('not.have.been.called')
        cy.get(`@${state}OnKeyDown`).should('not.have.been.called')
        // Neither a middle-click nor the context menu opens it in a new tab
        cy.findByTestId(state).then(($link) => {
          const win = $link[0].ownerDocument.defaultView!
          for (const type of ['auxclick', 'contextmenu']) {
            const event = new win.MouseEvent(type, {
              bubbles: true,
              cancelable: true,
              button: type === 'auxclick' ? 1 : 2,
            })
            $link[0].dispatchEvent(event)
            expect(event.defaultPrevented, type).to.equal(true)
          }
        })
      }
      // A loading native button stays focusable, like a plain loading Button
      cy.findByTestId('native')
        .should('not.be.disabled')
        .and('have.attr', 'aria-disabled', 'true')
      cy.findByTestId('native').click()
      cy.get('@nativeOnClick').should('not.have.been.called')
      // A button has no URL to open, so its context menu is left alone
      cy.findByTestId('native').then(($button) => {
        const win = $button[0].ownerDocument.defaultView!
        const menu = new win.MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
        })
        $button[0].dispatchEvent(menu)
        expect(menu.defaultPrevented).to.equal(false)
      })
    })
  })

  function mountStory(options: Parameters<typeof ButtonStory>[0] = {}) {
    mount(<ButtonStory {...options} />)
  }
  assertions(mountStory)
})

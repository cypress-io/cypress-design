/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import { IconActionPower } from '@cypress-design/react-icon'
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
      variant,
    }: {
      children: React.ReactNode
      variant?: React.ComponentProps<typeof Button>['variant']
    }) {
      const [loading, setLoading] = React.useState(false)
      return (
        <div className="flex items-center gap-4 p-4">
          <button data-cy="toggle" onClick={() => setLoading(!loading)}>
            Toggle
          </button>
          <Button
            data-cy="ds-button"
            loading={loading}
            variant={variant}
            onClick={cy.stub().as('onClick')}
          >
            {children}
          </Button>
        </div>
      )
    }

    function assertLoadingKeepsWidth() {
      cy.findByTestId('ds-button')
        .invoke('outerWidth')
        .then((width) => {
          cy.findByTestId('toggle').click()
          cy.findByTestId('ds-button').invoke('outerWidth').should('eq', width)
          cy.findByTestId('ds-button').invoke('outerHeight').should('eq', 40)
        })
    }

    it('blocks the button and sets aria-busy, keeping it focusable', () => {
      mount(
        <LoadingToggle>
          <IconActionPower className="mr-2" />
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
        .and('have.class', 'bg-gray-100')
        .and('have.css', 'cursor', 'not-allowed')
      cy.findByTestId('ds-button').click()
      cy.findByTestId('ds-button').focus()
      cy.realPress('Enter')
      cy.get('@onClick').should('not.have.been.called')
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

    it('styles a loading outline button like a disabled one', () => {
      mount(
        <div className="flex gap-4 p-4">
          <Button variant="outline-indigo" disabled data-cy="native">
            Save
          </Button>
          <Button variant="outline-indigo" loading data-cy="loading">
            Save
          </Button>
        </div>,
      )
      assertSameDisabledLook('native', 'loading')
    })

    it('centers the indicator when the leading icon is hidden', () => {
      mount(
        <Button loading>
          <IconActionPower className="mr-2" style={{ display: 'none' }} />
          Save
        </Button>,
      )
      cy.get('button svg').last().parent().should('have.class', 'inset-0')
    })

    it('does not remount the content when loading goes from undefined to true', () => {
      const onMount = cy.stub().as('onMount')
      function Counter() {
        React.useEffect(() => onMount(), [])
        return <span>Save</span>
      }
      function SUT() {
        const [busy, setBusy] = React.useState<boolean | undefined>(undefined)
        return (
          <>
            <button data-cy="toggle" onClick={() => setBusy(true)}>
              Toggle
            </button>
            <Button data-cy="ds-button" loading={busy}>
              <Counter />
            </Button>
          </>
        )
      }
      mount(<SUT />)
      cy.findByTestId('toggle').click()
      cy.findByTestId('ds-button').should('have.attr', 'aria-busy', 'true')
      cy.get('@onMount').should('have.been.calledOnce')
    })

    it('moves the indicator with the icon when the button resizes', () => {
      mount(
        <div data-cy="container" style={{ width: 300 }}>
          <Button data-cy="ds-button" loading className="w-full justify-center">
            <IconActionPower className="mr-2" />
            Save
          </Button>
        </div>,
      )
      cy.findByTestId('ds-button').find('svg').should('have.length', 2)
      // Resize outside React, so only the ResizeObserver can catch it
      cy.findByTestId('container').invoke('css', 'width', '600px')
      cy.findByTestId('ds-button').should(($button) => {
        const [icon, spinner] = $button.find('svg').toArray()
        const iconBox = icon.getBoundingClientRect()
        const spinnerBox = spinner.parentElement!.getBoundingClientRect()
        expect(
          iconBox.left - $button[0].getBoundingClientRect().left,
        ).to.be.greaterThan(200)
        expect(spinnerBox.left).to.be.closeTo(iconBox.left, 0.5)
      })
    })

    it('replaces the leading icon with a loading indicator and keeps the width', () => {
      mount(
        <LoadingToggle>
          <IconActionPower className="mr-2" />
          Save
        </LoadingToggle>,
      )
      assertLoadingKeepsWidth()
      cy.findByTestId('ds-button').within(() => {
        // The label keeps its color; only the icon is swapped
        cy.get('span.contents').should('not.have.class', 'text-transparent')
        cy.get('svg').should('have.length', 2)
        cy.get('svg').first().should('not.be.visible')
        cy.get('svg').last().should('be.visible')
      })
      cy.findByTestId('ds-button').then(($button) => {
        const [icon, spinner] = $button.find('svg').toArray()
        const iconBox = icon.getBoundingClientRect()
        // The indicator rotates, so measure its wrapper, not the SVG
        const spinnerBox = spinner.parentElement!.getBoundingClientRect()
        expect(spinnerBox.left).to.be.closeTo(iconBox.left, 0.5)
        expect(spinnerBox.top).to.be.closeTo(iconBox.top, 0.5)
        expect(spinnerBox.width).to.be.closeTo(iconBox.width, 0.5)
        expect(spinnerBox.height).to.be.closeTo(iconBox.height, 0.5)
      })
      cy.findByRole('button', { name: 'Save' }).should('exist')
    })

    it('centers a loading indicator over a button without an icon and keeps the width', () => {
      mount(<LoadingToggle>Save changes</LoadingToggle>)
      assertLoadingKeepsWidth()
      cy.findByTestId('ds-button').within(() => {
        cy.get('svg').should('be.visible')
      })
      cy.findByRole('button', { name: 'Save changes' })
        .should('have.attr', 'aria-busy', 'true')
        .then(($button) => {
          const buttonBox = $button[0].getBoundingClientRect()
          const indicator = $button.find('svg')[0]
          // Rotation moves the box's edges but not its center
          const spinnerBox = indicator.getBoundingClientRect()
          expect(getComputedStyle(indicator).width).to.equal('16px')
          expect(
            spinnerBox.left + spinnerBox.width / 2 - buttonBox.left,
          ).to.be.closeTo(buttonBox.width / 2, 1)
        })
    })

    it('spins an indicator that follows the text color of the variant', () => {
      mount(
        <div className="bg-gray-1000">
          <LoadingToggle variant="indigo-dark-mode">
            <IconActionPower className="mr-2" />
            Save
          </LoadingToggle>
        </div>,
      )
      cy.findByTestId('toggle').click()
      cy.findByTestId('ds-button').then(($button) => {
        const color = getComputedStyle($button[0]).color
        const indicator = $button.find('svg').last()
        expect(indicator).to.have.class('animate-spin')
        expect(indicator.closest('[aria-hidden="true"]')).to.have.length(1)
        expect(getComputedStyle(indicator.find('circle')[0]).stroke).to.equal(
          color,
        )
        expect(getComputedStyle(indicator.find('path')[0]).stroke).to.equal(
          color,
        )
      })
    })

    it('keeps a lone element child as the label', () => {
      mount(
        <Button loading>
          <span>Save</span>
        </Button>,
      )
      cy.findByRole('button', { name: 'Save' })
        .should('have.class', 'relative')
        .find('span')
        .first()
        .should('have.class', 'text-transparent')
    })

    it('replaces the icon of a square icon-only button', () => {
      mount(
        <Button square loading aria-label="Power">
          <IconActionPower />
        </Button>,
      )
      cy.findByRole('button', { name: 'Power' }).within(() => {
        cy.get('svg').should('have.length', 2)
        cy.get('svg').first().should('not.be.visible')
        cy.get('svg').last().should('be.visible')
      })
    })

    it('keeps a named icon as the name of an icon-only button', () => {
      mount(
        <Button square loading>
          <IconActionPower aria-label="Power" role="img" />
        </Button>,
      )
      cy.findByRole('button', { name: 'Power' })
        .should('have.attr', 'aria-busy', 'true')
        .find('svg')
        .first()
        .should('have.css', 'visibility', 'visible')
        .and('have.css', 'opacity', '0')
    })

    it('does not run pointer or key handlers while loading', () => {
      // Radix triggers and react-aria's usePress activate on these, not click
      const onPointerDown = cy.stub().as('onPointerDown')
      const onMouseDown = cy.stub().as('onMouseDown')
      const onKeyDown = cy.stub().as('onKeyDown')
      const onFocus = cy.stub().as('onFocus')
      mount(
        <Button
          loading
          onPointerDown={onPointerDown}
          onMouseDown={onMouseDown}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
        >
          Actions
        </Button>,
      )
      cy.get('button').realClick()
      cy.get('button').focus()
      cy.realPress('Enter')
      cy.realPress('Space')
      cy.get('@onPointerDown').should('not.have.been.called')
      cy.get('@onMouseDown').should('not.have.been.called')
      cy.get('@onKeyDown').should('not.have.been.called')
      cy.get('@onFocus').should('have.been.called')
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
        <Button href="#navigated" loading onClick={cy.stub().as('linkOnClick')}>
          <IconActionPower className="mr-2" />
          Export
        </Button>,
      )
      cy.get('a').should('have.attr', 'aria-busy', 'true').click()
      cy.get('@linkOnClick').should('not.have.been.called')
      cy.location('hash').should('not.eq', '#navigated')
    })

    it('keeps a label that starts with an element whole', () => {
      mount(
        <Button loading>
          <strong>Save</strong> changes
        </Button>,
      )
      cy.findByRole('button', { name: 'Save changes' }).within(() => {
        cy.get('strong').should('have.css', 'opacity', '0')
        cy.get('svg').should('have.length', 1)
      })
    })

    it('hides colored children behind a centered indicator', () => {
      mount(
        <Button loading>
          Next
          <IconActionPower className="ml-2" strokeColor="indigo-500" />
        </Button>,
      )
      cy.get('button svg').first().should('have.css', 'opacity', '0')
      cy.get('button svg').last().parent().should('have.class', 'inset-0')
    })

    it('does not remount the content when loading toggles', () => {
      const onMount = cy.stub().as('onMount')
      function Counter() {
        React.useEffect(() => onMount(), [])
        return <span>Save</span>
      }
      mount(
        <LoadingToggle>
          <IconActionPower className="mr-2" />
          <Counter />
        </LoadingToggle>,
      )
      cy.findByTestId('toggle').click()
      cy.findByTestId('ds-button').should('have.attr', 'aria-busy', 'true')
      cy.findByTestId('toggle').click()
      cy.findByTestId('ds-button').should('not.have.attr', 'aria-busy')
      cy.get('@onMount').should('have.been.calledOnce')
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
                  <IconActionPower className="mr-2" />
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

    it('does not run pointer or key handlers on a blocked child', () => {
      const onPointerDown = cy.stub().as('onPointerDown')
      const onKeyDown = cy.stub().as('onKeyDown')
      mount(
        <Button asChild disabled onPointerDown={onPointerDown}>
          <a href="#runs" onKeyDown={onKeyDown}>
            Runs
          </a>
        </Button>,
      )
      cy.get('a').realClick()
      cy.get('a').focus()
      cy.realPress('Enter')
      cy.get('@onPointerDown').should('not.have.been.called')
      cy.get('@onKeyDown').should('not.have.been.called')
      cy.location('hash').should('not.eq', '#runs')
    })

    it('gives a router link the button classes, focus and click handling', () => {
      const ref = React.createRef<HTMLButtonElement | HTMLAnchorElement>()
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

    it('blocks middle clicks on loading links', () => {
      mount(
        <div className="flex gap-4 p-4">
          <Button href="#a" loading data-cy="href">
            Export
          </Button>
          <Button asChild loading data-cy="child">
            <a href="#b">Runs</a>
          </Button>
        </div>,
      )
      for (const id of ['href', 'child']) {
        cy.findByTestId(id).then(($link) => {
          const win = $link[0].ownerDocument.defaultView!
          const event = new win.MouseEvent('auxclick', {
            bubbles: true,
            cancelable: true,
            button: 1,
          })
          $link[0].dispatchEvent(event)
          expect(event.defaultPrevented).to.equal(true)
        })
      }
    })

    it('styles a disabled outline router link like a disabled button', () => {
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

    it('keeps the child ref', () => {
      const childRef = React.createRef<HTMLAnchorElement>()
      const buttonRef = React.createRef<HTMLButtonElement | HTMLAnchorElement>()
      mount(
        <Button asChild ref={buttonRef}>
          <a ref={childRef} href="#">
            Link
          </a>
        </Button>,
      )
      cy.get('a').then(($el) => {
        expect(childRef.current).to.equal($el[0])
        expect(buttonRef.current).to.equal($el[0])
      })
    })

    it('marks a loading or disabled child as busy and disabled', () => {
      mount(
        <div className="flex gap-4 p-4">
          <Button asChild loading data-cy="loading">
            <a href="#">
              <IconActionPower className="mr-2" />
              Loading
            </a>
          </Button>
          <Button asChild disabled data-cy="disabled">
            <a href="#">Disabled</a>
          </Button>
        </div>,
      )
      cy.findByTestId('loading')
        .should('have.attr', 'aria-busy', 'true')
        .and('have.attr', 'aria-disabled', 'true')
        .and('not.have.attr', 'disabled')
      cy.findByTestId('loading').find('svg').should('have.length', 2)
      cy.findByTestId('disabled')
        .should('have.attr', 'aria-disabled', 'true')
        .and('have.class', 'bg-gray-100')
        .and('not.have.attr', 'aria-busy')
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
            >
              <RouterLink
                to="/runs"
                navigate={cy.stub().as(`${state}Navigate`)}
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
      for (const state of ['loading', 'disabled']) {
        cy.findByTestId(state).click()
        cy.findByTestId(state).focus()
        cy.realPress('Enter')
        cy.get(`@${state}Navigate`).should('not.have.been.called')
        cy.get(`@${state}ButtonOnClick`).should('not.have.been.called')
      }
      // A loading native button stays focusable, like a plain loading Button
      cy.findByTestId('native')
        .should('not.be.disabled')
        .and('have.attr', 'aria-disabled', 'true')
      cy.findByTestId('native').click()
      cy.get('@nativeOnClick').should('not.have.been.called')
    })
  })

  function mountStory(options: Parameters<typeof ButtonStory>[0] = {}) {
    mount(<ButtonStory {...options} />)
  }
  assertions(mountStory)
})

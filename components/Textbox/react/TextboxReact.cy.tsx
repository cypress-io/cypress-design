/// <reference types="cypress" />

import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { mount } from 'cypress/react'
import Textbox from './Textbox'
import {
  type TextboxTheme,
  type TextboxVariant,
} from '@cypress-design/constants-textbox'
import { IconShapeLightningBolt } from '@cypress-design/react-icon'
import assertions, {
  type TextboxStoryOptions,
  visualAssertions,
} from '../assertions'

describe('Shared', { viewportHeight: 800, viewportWidth: 1200 }, () => {
  function mountStory(options: TextboxStoryOptions = {}) {
    const {
      disabled = false,
      placeholder = 'Enter text...',
      value,
      variant = 'default',
      theme = 'light',
      size = '40',
      rounded = false,
    } = options

    mount(
      <div className="p-4">
        <Textbox
          disabled={disabled}
          placeholder={placeholder}
          defaultValue={value}
          variant={variant}
          theme={theme}
          size={size}
          rounded={rounded}
        />
      </div>,
    )
  }

  visualAssertions(
    () => {
      const themes: TextboxTheme[] = ['light', 'dark']
      const variants: TextboxVariant[] = [
        'default',
        'valid',
        'invalid',
        'warning',
      ]
      mount(
        <div className="flex flex-col gap-4 p-4">
          Default state with all variants
          {variants.map((variant) => (
            <Textbox
              key={variant}
              variant={variant}
              defaultValue={`${variant}`}
              aria-label={`Default ${variant}`}
            />
          ))}
          Disabled state with all variants
          {variants.map((variant) => (
            <Textbox
              key={variant}
              variant={variant}
              disabled
              defaultValue={`Disabled ${variant}`}
              aria-label={`Disabled ${variant}`}
            />
          ))}
          Placeholder
          <Textbox
            placeholder="Placeholder state"
            aria-label="Placeholder state"
          />
          Themes
          {themes.map((theme) => (
            <Textbox
              key={theme}
              theme={theme}
              defaultValue={`${theme} theme`}
              aria-label={`${theme} theme`}
            />
          ))}
        </div>,
      )
    },
    () => {
      mount(
        <div className="flex flex-col gap-4 p-4">
          Labels
          <Textbox
            labelLeft="Left"
            defaultValue="With left label"
            aria-label="With left label"
          />
          <Textbox
            labelRight="Right"
            defaultValue="With right label"
            aria-label="With right label"
          />
          <Textbox
            labelLeft="Left"
            labelRight="Right"
            defaultValue="With both labels"
            aria-label="With both labels"
          />
          Icons
          <Textbox
            iconLeft={IconShapeLightningBolt}
            defaultValue="With left icon"
            aria-label="With left icon"
          />
          <Textbox
            iconRight={IconShapeLightningBolt}
            defaultValue="With right icon"
            aria-label="With right icon"
          />
          <Textbox
            iconLeft={IconShapeLightningBolt}
            iconRight={IconShapeLightningBolt}
            defaultValue="With both icons"
            aria-label="With both icons"
          />
          Divider
          <Textbox
            iconLeft={IconShapeLightningBolt}
            divider
            defaultValue="With divider"
            aria-label="With divider"
          />
          Rounded corners
          <Textbox
            rounded
            defaultValue="Rounded corners"
            aria-label="Rounded corners"
          />
          Complete example
          <Textbox
            labelLeft="Search"
            iconLeft={IconShapeLightningBolt}
            divider
            defaultValue="Search term"
            iconRight={IconShapeLightningBolt}
            labelRight="Results"
            aria-label="Complete example"
          />
        </div>,
      )
    },
  )

  assertions(mountStory)
})

describe('Function', () => {
  it('should handle value changes - controlled component', () => {
    const SUT = () => {
      const [value, setValue] = React.useState('')
      return (
        <div className="p-4">
          <Textbox
            value={value}
            onChange={(e) => setValue(e.currentTarget.value)}
            placeholder="Type here..."
          />
          <div data-cy="value-display" className="mt-2">
            Value: {value}
          </div>
        </div>
      )
    }

    mount(<SUT />)
    cy.get('input').type('Hello')
    cy.get('[data-cy="value-display"]').should('contain', 'Hello')
  })

  it('should handle focus and blur events', () => {
    const onFocus = cy.stub().as('onFocus')
    const onBlur = cy.stub().as('onBlur')
    mount(
      <Textbox placeholder="Test focus" onFocus={onFocus} onBlur={onBlur} />,
    )
    cy.get('input').focus()
    cy.get('@onFocus').should('have.been.calledOnce')
    cy.get('input').blur()
    cy.get('@onBlur').should('have.been.calledOnce')
  })

  it('should apply aria-invalid for invalid variant', () => {
    mount(
      <Textbox
        variant="invalid"
        defaultValue="Invalid input"
        aria-label="Invalid input"
      />,
    )
    cy.get('input').should('have.attr', 'aria-invalid', 'true')
  })

  it('should handle aria attributes', () => {
    mount(
      <div>
        <Textbox
          aria-label="Test input"
          aria-describedby="help-text"
          placeholder="Accessible input"
        />
        <span id="help-text">Help text for the input.</span>
      </div>,
    )
    cy.get('input')
      .should('have.attr', 'aria-label', 'Test input')
      .should('have.attr', 'aria-describedby', 'help-text')
  })
})

describe('Ref Forwarding', () => {
  it('should forward ref to input element', () => {
    const inputRef = React.createRef<HTMLInputElement>()

    mount(
      <div>
        <Textbox ref={inputRef} placeholder="Test input" />
      </div>,
    )

    cy.then(() => {
      expect(inputRef.current).to.exist
      expect(inputRef.current?.tagName).to.equal('INPUT')
      expect(inputRef.current?.placeholder).to.equal('Test input')
    })
  })

  it('should allow programmatic focus via ref', () => {
    const inputRef = React.createRef<HTMLInputElement>()

    mount(
      <div>
        <Textbox ref={inputRef} placeholder="Test input" />
        <button
          onClick={() => {
            inputRef.current?.focus()
          }}
        >
          Focus
        </button>
      </div>,
    )

    cy.get('input').should('not.be.focused')
    cy.get('button').click()
    cy.get('input').should('be.focused')
  })

  it('should allow programmatic value manipulation via ref', () => {
    const inputRef = React.createRef<HTMLInputElement>()

    mount(
      <div>
        <Textbox ref={inputRef} aria-label="Test input" />
        <button
          onClick={() => {
            if (inputRef.current) {
              inputRef.current.value = 'Programmatic value'
            }
          }}
        >
          Set Value
        </button>
      </div>,
    )

    cy.get('input').should('have.value', '')
    cy.get('button').click()
    cy.get('input').should('have.value', 'Programmatic value')
  })
})

describe('Keyboard Event Handlers', () => {
  it('should call onKeyDown handler', () => {
    const onKeyDown = cy.stub().as('onKeyDown')

    mount(<Textbox placeholder="Test" onKeyDown={onKeyDown} />)

    cy.get('input').type('a')
    cy.get('@onKeyDown').should('have.been.called')
    cy.get('@onKeyDown').should('have.been.calledWithMatch', {
      key: 'a',
    })
  })

  it('should call onKeyUp handler', () => {
    const onKeyUp = cy.stub().as('onKeyUp')

    mount(<Textbox placeholder="Test" onKeyUp={onKeyUp} />)

    cy.get('input').type('b')
    cy.get('@onKeyUp').should('have.been.called')
  })

  it('should handle Enter key press', () => {
    const onKeyDown = cy.stub().as('onKeyDown')

    mount(<Textbox placeholder="Test" onKeyDown={onKeyDown} />)

    cy.get('input').type('{enter}')
    cy.get('@onKeyDown').should('have.been.calledWithMatch', {
      key: 'Enter',
    })
  })

  it('should handle Escape key press', () => {
    const onKeyDown = cy.stub().as('onKeyDown')

    mount(<Textbox placeholder="Test" onKeyDown={onKeyDown} />)

    cy.get('input').type('{esc}')
    cy.get('@onKeyDown').should('have.been.calledWithMatch', {
      key: 'Escape',
    })
  })

  it('should handle Tab key navigation', () => {
    const onKeyDown = cy.stub().as('onKeyDown')

    mount(
      <div>
        <Textbox placeholder="First" onKeyDown={onKeyDown} />
        <Textbox placeholder="Second" />
      </div>,
    )

    cy.get('input[placeholder="First"]').focus()
    cy.press(Cypress.Keyboard.Keys.TAB)
    cy.get('input[placeholder="Second"]').should('have.focus')
  })
})

describe('Suffix', () => {
  function mountWithSuffix(
    props: Partial<React.ComponentProps<typeof Textbox>> = {},
  ) {
    const onClear = cy.stub().as('onClear')
    mount(
      <div className="flex w-96 flex-col gap-4 p-4">
        <div data-cy="field">
          <Textbox
            aria-label="Search specs"
            defaultValue="login"
            suffix={
              <>
                <span data-cy="count">3 matches</span>
                <button type="button" onClick={onClear}>
                  Clear
                </button>
              </>
            }
            {...props}
          />
        </div>
        <button type="button">After</button>
      </div>,
    )
  }

  it('puts the suffix in the Tab order after the input', () => {
    mountWithSuffix()
    cy.get('input').focus()
    cy.press(Cypress.Keyboard.Keys.TAB)
    cy.contains('button', 'Clear').should('have.focus')
    cy.press(Cypress.Keyboard.Keys.TAB)
    cy.contains('button', 'After').should('have.focus')
  })

  it('clicks a suffix button without focusing the input', () => {
    mountWithSuffix()
    cy.contains('button', 'Clear').click()
    cy.get('@onClear').should('have.been.calledOnce')
    cy.get('input').should('not.have.focus')
  })

  it('keeps the suffix out of the label and the input name', () => {
    mountWithSuffix({ labelLeft: 'Specs' })
    cy.contains('button', 'Clear').closest('label').should('not.exist')
    cy.get('input')
      .invoke('prop', 'labels')
      .then((labels: NodeListOf<HTMLLabelElement>) => {
        const text = Array.from(labels)
          .map((label) => label.textContent)
          .join(' ')
        expect(text).to.contain('Specs')
        expect(text).not.to.contain('Clear')
        expect(text).not.to.contain('matches')
      })
  })

  it('focuses the input when the field background is clicked', () => {
    mountWithSuffix()
    cy.get('[data-cy=field] > div').click('right')
    cy.get('input').should('have.focus')
  })

  it('focuses the input when non-interactive suffix content is clicked', () => {
    mountWithSuffix()
    cy.get('[data-cy=count]').click()
    cy.get('input').should('have.focus')
  })

  it('focuses the input when a side label is clicked', () => {
    mountWithSuffix({ labelLeft: 'Specs', labelRight: 'Right' })
    cy.contains('label', 'Specs').click()
    cy.get('input').should('have.focus')
    cy.contains('button', 'After').focus()
    cy.contains('label', 'Right').click()
    cy.get('input').should('have.focus')
  })

  it('leaves presses in a portaled suffix menu to the menu', () => {
    const onPick = cy.stub().as('onPick')
    mount(
      <div className="p-4">
        <Textbox
          aria-label="Search specs"
          suffix={ReactDOM.createPortal(
            <div role="menu" data-cy="menu">
              <div role="menuitem" tabIndex={-1} onClick={onPick}>
                Pick
              </div>
              <div data-cy="menu-text">Recent searches</div>
            </div>,
            document.body,
          )}
        />
      </div>,
    )
    cy.get('[data-cy=menu-text]').then(($text) => {
      const event = new MouseEvent('mousedown', {
        bubbles: true,
        cancelable: true,
        button: 0,
      })
      $text[0].dispatchEvent(event)
      expect(event.defaultPrevented, 'mousedown default prevented').to.equal(
        false,
      )
    })
    cy.get('input').should('not.have.focus')
    cy.contains('[role=menuitem]', 'Pick').click()
    cy.get('@onPick').should('have.been.calledOnce')
    cy.get('input').should('not.have.focus')
  })

  it('disables suffix controls when the textbox is disabled', () => {
    mountWithSuffix({ disabled: true })
    cy.contains('button', 'Clear').should('be.disabled')
    cy.contains('button', 'Clear').realClick()
    cy.get('@onClear').should('not.have.been.called')
    cy.get('[data-cy=count]').should('be.visible')
  })

  it('calls a callback ref with the input, then null on unmount', () => {
    const calls: Array<HTMLInputElement | null> = []
    const ref = (node: HTMLInputElement | null) => {
      calls.push(node)
    }
    mount(<Textbox aria-label="Plain" ref={ref} />)
    cy.then(() => {
      expect(calls).to.have.length(1)
      expect(calls[0]).to.be.instanceOf(HTMLInputElement)
    })
    mount(<div />)
    cy.then(() => {
      expect(calls).to.have.length(2)
      expect(calls[1]).to.equal(null)
    })
  })

  it('keeps a caller id on the input', () => {
    mountWithSuffix({ id: 'spec-search', labelLeft: 'Specs' })
    cy.get('input').should('have.id', 'spec-search')
    cy.contains('label', 'Specs').should('have.attr', 'for', 'spec-search')
  })

  it('forwards the ref to the input', () => {
    const ref = React.createRef<HTMLInputElement>()
    mountWithSuffix({ ref })
    cy.then(() => {
      expect(ref.current).to.be.instanceOf(HTMLInputElement)
    })
  })

  it('does not focus a disabled input from the field background', () => {
    mountWithSuffix({ disabled: true })
    cy.get('[data-cy=field] > div').click('right')
    cy.get('input').should('not.have.focus')
  })

  it('keeps focus and value while the suffix appears and disappears', () => {
    function SearchField() {
      const [query, setQuery] = React.useState('')
      return (
        <Textbox
          aria-label="Search specs"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          suffix={
            query ? (
              <button type="button" onClick={() => setQuery('')}>
                Clear
              </button>
            ) : null
          }
        />
      )
    }
    // cypress/support/component.ts fails the test if this logs a warning.
    let original: HTMLInputElement
    mount(<SearchField />)
    cy.get('input').then(($input) => {
      original = $input[0] as HTMLInputElement
    })
    cy.get('input').focus().type('log')
    cy.contains('button', 'Clear').should('exist')
    cy.get('input').should('have.value', 'log').and('have.focus')
    cy.get('input').type('{selectall}{backspace}')
    cy.contains('button', 'Clear').should('not.exist')
    cy.get('input').should('have.value', '').and('have.focus')
    cy.get('input').should(($input) => {
      expect($input[0], 'same input element').to.equal(original)
    })
  })

  // cypress/support/component.ts spies on console.warn and fails any test
  // that warns, so this reads that spy and clears it.
  it('warns once when suffix switches between undefined and a value', () => {
    const warnings = () =>
      cy
        .window()
        .its('console.warn') as unknown as Cypress.Chainable<sinon.SinonSpy>
    function Toggling() {
      const [show, setShow] = React.useState<boolean | undefined>(undefined)
      return (
        <>
          <Textbox
            aria-label="Search specs"
            suffix={show && <span>3 matches</span>}
          />
          <button type="button" onClick={() => setShow((value) => !value)}>
            Toggle
          </button>
        </>
      )
    }
    mount(<Toggling />)
    warnings().should('not.have.been.called')
    cy.contains('button', 'Toggle').click()
    warnings()
      .should('have.been.calledOnce')
      .and('have.been.calledWithMatch', /Pass `null`/)
    cy.contains('button', 'Toggle').click()
    cy.contains('button', 'Toggle').click()
    warnings().should('have.been.calledOnce')
    warnings().then((warn) => warn.resetHistory())
  })

  it('can return focus to the input from a clear button that removes itself', () => {
    function ClearableField() {
      const [query, setQuery] = React.useState('login')
      const inputRef = React.useRef<HTMLInputElement>(null)
      return (
        <Textbox
          ref={inputRef}
          aria-label="Search specs"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          suffix={
            query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  inputRef.current?.focus()
                }}
              >
                Clear
              </button>
            ) : null
          }
        />
      )
    }
    mount(<ClearableField />)
    cy.get('input').focus()
    cy.press(Cypress.Keyboard.Keys.TAB)
    cy.contains('button', 'Clear').should('have.focus')
    cy.realPress('Enter')
    cy.contains('button', 'Clear').should('not.exist')
    cy.get('input').should('have.value', '').and('have.focus')
  })

  it('links the labels to the input when id is passed as undefined', () => {
    mountWithSuffix({ id: undefined, labelLeft: 'Specs' })
    cy.get('input')
      .invoke('attr', 'id')
      .should('be.a', 'string')
      .then((id) => {
        cy.contains('label', 'Specs').should('have.attr', 'for', id)
      })
    cy.contains('label', 'Specs').click()
    cy.get('input').should('have.focus')
  })

  it('does not restyle the field for disabled or empty suffix controls', () => {
    mount(
      <div className="flex w-96 flex-col gap-4 p-4">
        <div data-cy="plain">
          <Textbox aria-label="Plain" iconLeft={IconShapeLightningBolt} />
        </div>
        <div data-cy="disabled-input">
          <Textbox
            aria-label="Disabled input"
            iconLeft={IconShapeLightningBolt}
            disabled
            suffix={<button type="button">Clear</button>}
          />
        </div>
        <div data-cy="suffix-inputs">
          <Textbox
            aria-label="With inputs in the suffix"
            iconLeft={IconShapeLightningBolt}
            suffix={
              <>
                <input type="checkbox" aria-label="Exact match" disabled />
                <input aria-label="Filter" placeholder="Filter" />
              </>
            }
          />
        </div>
        <div data-cy="disabled-button">
          <Textbox
            aria-label="With disabled button"
            iconLeft={IconShapeLightningBolt}
            suffix={
              <button type="button" disabled>
                Clear
              </button>
            }
          />
        </div>
      </div>,
    )
    const look = (selector: string) =>
      cy.get(`${selector} > *`).then(($field) => {
        const field = $field[0]
        const icon = field.querySelector('svg')!
        return {
          background: getComputedStyle(field).backgroundColor,
          border: getComputedStyle(field).borderTopColor,
          cursor: getComputedStyle(field).cursor,
          icon: getComputedStyle(icon).color,
        }
      })
    look('[data-cy=plain]').then((plain) => {
      look('[data-cy=disabled-button]').should('deep.equal', plain)
      look('[data-cy=suffix-inputs]').should('deep.equal', plain)
      look('[data-cy=disabled-input]').then((disabled) => {
        expect(disabled.cursor).to.equal('not-allowed')
        expect(disabled.background).not.to.equal(plain.background)
        expect(disabled.icon).not.to.equal(plain.icon)
      })
    })
  })

  it('keeps the field height, padding, and invalid styling', () => {
    mount(
      <div className="flex w-96 flex-col gap-4 p-4">
        {(['32', '40', '48'] as const).map((size) => (
          <React.Fragment key={size}>
            <div data-cy={`plain-${size}`}>
              <Textbox size={size} variant="invalid" aria-label="Plain" />
            </div>
            <div data-cy={`suffix-${size}`}>
              <Textbox
                size={size}
                variant="invalid"
                aria-label="With suffix"
                suffix={<button type="button">Clear</button>}
              />
            </div>
          </React.Fragment>
        ))}
      </div>,
    )

    const fieldStyles = (selector: string) =>
      cy.get(`${selector} > *`).then(($field) => {
        const field = $field[0]
        const container = field
          .querySelector('input')!
          .closest('label > div, div > div') as HTMLElement
        const style = getComputedStyle(field)
        const containerStyle = getComputedStyle(container)
        return {
          height: field.getBoundingClientRect().height,
          borderTopColor: style.borderTopColor,
          borderRightColor: style.borderRightColor,
          borderBottomColor: style.borderBottomColor,
          borderLeftColor: style.borderLeftColor,
          backgroundColor: style.backgroundColor,
          paddingLeft: containerStyle.paddingLeft,
          paddingRight: containerStyle.paddingRight,
        }
      })

    ;(['32', '40', '48'] as const).forEach((size) => {
      fieldStyles(`[data-cy=plain-${size}]`).then((plain) => {
        expect(plain.height).to.equal(Number(size))
        fieldStyles(`[data-cy=suffix-${size}]`).should('deep.equal', plain)
      })
    })

    cy.get('[data-cy=suffix-40] input').should(
      'have.attr',
      'aria-invalid',
      'true',
    )
  })
})

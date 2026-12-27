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
            iconLeft={IconShapeLightningBolt}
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

  const blurInput = () => cy.contains('button', 'After').focus()

  it('keeps suffix buttons in the Tab order with their own clicks', () => {
    mountWithSuffix()
    cy.get('input').focus()
    cy.press(Cypress.Keyboard.Keys.TAB)
    cy.contains('button', 'Clear').should('have.focus')
    cy.press(Cypress.Keyboard.Keys.TAB)
    cy.contains('button', 'After').should('have.focus')

    cy.contains('button', 'Clear').click()
    cy.get('@onClear').should('have.been.calledOnce')
    cy.get('[data-cy=field] input').should('not.have.focus')
  })

  it('focuses the input from empty field space, icons, labels, and plain suffix text', () => {
    mountWithSuffix({ labelLeft: 'Specs', labelRight: 'Right' })
    const targets = [
      () => cy.get('[data-cy=field] > div').click('right'),
      () => cy.get('[data-cy=field] svg').click(),
      () => cy.get('[data-cy=count]').click(),
      () => cy.contains('label', 'Specs').click(),
      () => cy.contains('label', 'Right').click(),
    ]
    targets.forEach((clickTarget) => {
      blurInput()
      clickTarget()
      cy.get('[data-cy=field] input').should('have.focus')
    })
  })

  it("passes clicks on the field to the input's onClick", () => {
    const onInputClick = cy.stub().as('onInputClick')
    mountWithSuffix({ onClick: onInputClick, labelLeft: 'Specs' })
    cy.get('[data-cy=field] svg').click()
    cy.get('@onInputClick').should('have.been.calledOnce')
    cy.get('[data-cy=field] > div').click('right')
    cy.get('@onInputClick').should('have.been.calledTwice')
    cy.contains('label', 'Specs').click()
    cy.get('@onInputClick').should('have.been.calledThrice')
    cy.get('[data-cy=field] input').click()
    cy.get('@onInputClick').its('callCount').should('equal', 4)
    cy.contains('button', 'Clear').click()
    cy.get('@onClear').should('have.been.calledOnce')
    cy.get('@onInputClick').its('callCount').should('equal', 4)
  })

  it('clicks the input once inside a label that wraps the whole field', () => {
    const onInputClick = cy.stub().as('onInputClick')
    mount(
      <label data-cy="outer">
        Search
        <Textbox iconLeft={IconShapeLightningBolt} onClick={onInputClick} />
      </label>,
    )
    cy.get('[data-cy=outer] svg').click()
    cy.get('@onInputClick').should('have.been.calledOnce')
    cy.get('input').should('have.focus')
  })

  it('leaves presses on custom suffix controls to them', () => {
    const onInputClick = cy.stub().as('onInputClick')
    const onToggle = cy.stub().as('onToggle')
    mount(
      <div className="w-96 p-4">
        <Textbox
          aria-label="Search specs"
          onClick={onInputClick}
          suffix={
            <>
              <span role="button" onClick={onToggle}>
                Regex
              </span>
              <details>
                <summary>Options</summary>
              </details>
            </>
          }
        />
      </div>,
    )
    cy.contains('[role=button]', 'Regex').click()
    cy.get('@onToggle').should('have.been.calledOnce')
    cy.contains('summary', 'Options').click()
    cy.get('details').should('have.attr', 'open')
    cy.get('@onInputClick').should('not.have.been.called')
    cy.get('input').should('not.have.focus')
  })

  it('does not focus a disabled input, and disables suffix controls with it', () => {
    mountWithSuffix({ disabled: true })
    cy.get('[data-cy=field] > div').click('right')
    cy.get('[data-cy=field] input').should('not.have.focus')
    cy.contains('button', 'Clear').should('be.disabled')
    // A real click, because Cypress's forced click skips the browser's
    // disabled check.
    cy.contains('button', 'Clear').realClick()
    cy.get('@onClear').should('not.have.been.called')
    cy.get('[data-cy=count]').should('be.visible')
  })

  it('links the side labels to the input and keeps the suffix out of its name', () => {
    mountWithSuffix({ labelLeft: 'Specs', 'aria-label': undefined })
    cy.contains('button', 'Clear').closest('label').should('not.exist')
    cy.get('[data-cy=field] input')
      .invoke('prop', 'labels')
      .then((labels: NodeListOf<HTMLLabelElement>) => {
        const text = Array.from(labels)
          .map((label) => label.textContent)
          .join(' ')
        expect(text).to.equal('Specs')
      })

    mountWithSuffix({ labelLeft: 'Specs', id: 'spec-search' })
    cy.get('[data-cy=field] input').should('have.id', 'spec-search')
    cy.contains('label', 'Specs').should('have.attr', 'for', 'spec-search')

    // Without side labels, nothing needs an id, so none is added.
    mountWithSuffix()
    cy.get('[data-cy=field] input').should('not.have.attr', 'id')

    // A wrapper that forwards an unset `id` still gets a working link.
    mountWithSuffix({ labelLeft: 'Specs', id: undefined })
    cy.get('[data-cy=field] input')
      .invoke('attr', 'id')
      .should('be.a', 'string')
      .then((id) => {
        cy.contains('label', 'Specs').should('have.attr', 'for', id)
      })
  })

  it('leaves presses in a portaled suffix menu to the menu', () => {
    const onPick = cy.stub().as('onPick')
    mount(
      <Textbox
        aria-label="Search specs"
        suffix={ReactDOM.createPortal(
          <div role="menu">
            <div role="menuitem" tabIndex={-1} onClick={onPick}>
              Pick
            </div>
            <div data-cy="menu-text">Recent searches</div>
          </div>,
          document.body,
        )}
      />,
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
    cy.contains('[role=menuitem]', 'Pick').click()
    cy.get('@onPick').should('have.been.calledOnce')
    cy.get('input').should('not.have.focus')
  })

  it('keeps the input mounted while the suffix appears and disappears', () => {
    function SearchField() {
      const [query, setQuery] = React.useState('')
      return (
        <Textbox
          aria-label="Search specs"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          suffix={query ? <span>{query.length} chars</span> : undefined}
        />
      )
    }
    let original: HTMLInputElement
    mount(<SearchField />)
    cy.get('input').then(($input) => {
      original = $input[0] as HTMLInputElement
    })
    cy.get('input').focus().type('log')
    cy.contains('3 chars').should('exist')
    cy.get('input').type('{selectall}{backspace}')
    cy.contains('chars').should('not.exist')
    cy.get('input').should(($input) => {
      expect($input[0], 'same input element').to.equal(original)
      expect($input[0]).to.equal(document.activeElement)
    })
  })

  it('keeps the field size and state styling with any suffix content', () => {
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
        <div data-cy="plain">
          <Textbox aria-label="Plain" iconLeft={IconShapeLightningBolt} />
        </div>
        <div data-cy="suffix-controls">
          <Textbox
            aria-label="With disabled and empty controls"
            iconLeft={IconShapeLightningBolt}
            suffix={
              <>
                <button type="button" disabled>
                  Clear
                </button>
                <input type="checkbox" aria-label="Exact match" disabled />
                <input aria-label="Filter" placeholder="Filter" />
              </>
            }
          />
        </div>
        <div data-cy="disabled">
          <Textbox
            aria-label="Disabled"
            iconLeft={IconShapeLightningBolt}
            disabled
          />
        </div>
      </div>,
    )

    const look = (selector: string) =>
      cy.get(`${selector} > *`).then(($field) => {
        const field = $field[0]
        const style = getComputedStyle(field)
        const container = getComputedStyle(field.querySelector(':scope > div')!)
        const icon = field.querySelector('svg')
        return {
          height: field.getBoundingClientRect().height,
          border: [
            style.borderTopColor,
            style.borderRightColor,
            style.borderBottomColor,
            style.borderLeftColor,
          ].join(' '),
          background: style.backgroundColor,
          cursor: style.cursor,
          padding: `${container.paddingLeft} ${container.paddingRight}`,
          icon: icon ? getComputedStyle(icon).color : null,
        }
      })

    ;(['32', '40', '48'] as const).forEach((size) => {
      look(`[data-cy=plain-${size}]`).then((plain) => {
        expect(plain.height).to.equal(Number(size))
        look(`[data-cy=suffix-${size}]`).should('deep.equal', plain)
      })
    })
    look('[data-cy=plain]').then((plain) => {
      look('[data-cy=suffix-controls]').should('deep.equal', plain)
      // The disabled styles still apply to the field's own input.
      look('[data-cy=disabled]').then((disabled) => {
        expect(disabled.cursor).to.equal('not-allowed')
        expect(disabled.background).not.to.equal(plain.background)
        expect(disabled.icon).not.to.equal(plain.icon)
      })
    })
    cy.percySnapshot('Textbox suffix - react')
  })
})

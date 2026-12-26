/// <reference types="cypress" />

import * as React from 'react'
import { mount } from 'cypress/react'
import Modal from './Modal'
import { createFocusReturn } from '@cypress-design/constants-modal'
import assertions, { type ModalStoryOptions } from '../assertions'

type ReactStoryOptions = ModalStoryOptions & {
  className?: string
  'aria-label'?: string
}

const ComponentUsingModal = ({ footer, ...options }: ReactStoryOptions) => {
  const [visibleModal, setVisibleModal] = React.useState(false)
  return (
    <div>
      <div className="h-[900px] w-[50px] bg-red-200"></div>
      <button onClick={() => setVisibleModal(true)}>Open Modal</button>
      <div className="h-[900px] w-[50px] bg-red-200"></div>
      <Modal
        {...options}
        footer={footer ? <span>{footer}</span> : undefined}
        show={visibleModal}
        onClose={() => setVisibleModal(false)}
      >
        <p>
          Contents of the modal: Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Id perspiciatis hic ad minima ex recusandae autem
          incidunt, perferendis, illo voluptatum repudiandae iste voluptate
          reiciendis quam officiis voluptas laboriosam eligendi explicabo!
        </p>
      </Modal>
    </div>
  )
}

describe('Modal', () => {
  function mountStory(options: ReactStoryOptions = {}) {
    mount(<ComponentUsingModal {...options} />)
  }
  assertions(mountStory)

  function openModal() {
    cy.findByRole('button', { name: 'Open Modal' }).click()
    cy.findByRole('dialog').should('be.visible')
  }

  describe('labelling', () => {
    it('names the dialog after its title', () => {
      mountStory({ title: 'Send feedback' })
      openModal()
      cy.findByRole('dialog', { name: 'Send feedback' }).should('be.visible')
    })

    it('names an untitled dialog with aria-label', () => {
      mountStory({ 'aria-label': 'Unsaved changes' })
      openModal()
      cy.findByRole('dialog', { name: 'Unsaved changes' }).should(
        'not.have.attr',
        'aria-labelledby',
      )
    })

    it('lets aria-label override the title as the name', () => {
      mountStory({ title: 'Delete', 'aria-label': 'Delete the main branch' })
      openModal()
      cy.findByRole('dialog', { name: 'Delete the main branch' }).should(
        'not.have.attr',
        'aria-labelledby',
      )
    })

    it('ignores an empty aria-label and keeps the title as the name', () => {
      mountStory({ title: 'Delete', 'aria-label': '' })
      openModal()
      cy.findByRole('dialog', { name: 'Delete' }).should('be.visible')
    })

    it('ignores an aria-label of only spaces and keeps the title as the name', () => {
      mountStory({ title: 'Delete', 'aria-label': '   ' })
      openModal()
      cy.findByRole('dialog', { name: 'Delete' })
        .should('be.visible')
        .and('not.have.attr', 'aria-label')
    })

    it('has no aria-labelledby without a title', () => {
      mountStory()
      openModal()
      cy.findByRole('dialog').should('not.have.attr', 'aria-labelledby')
    })
  })

  describe('focus return', () => {
    it('returns focus to the trigger after the close button', () => {
      mountStory({ title: 'Modal' })
      openModal()
      cy.findByRole('button', { name: 'Close' }).click()
      cy.findByRole('dialog').should('not.exist')
      cy.findByRole('button', { name: 'Open Modal' }).should('have.focus')
    })

    it('returns focus to the trigger after Escape', () => {
      mountStory({ title: 'Modal' })
      cy.findByRole('button', { name: 'Open Modal' }).focus()
      cy.realPress('Enter')
      cy.findByRole('button', { name: 'Close' }).should('have.focus')
      cy.realPress('Escape')
      cy.findByRole('dialog').should('not.exist')
      cy.findByRole('button', { name: 'Open Modal' }).should('have.focus')
    })

    it('returns focus to the trigger after a backdrop click', () => {
      mountStory({ title: 'Modal' })
      openModal()
      cy.get('body').realClick({ x: 4, y: 4 })
      cy.findByRole('dialog').should('not.exist')
      cy.findByRole('button', { name: 'Open Modal' }).should('have.focus')
    })
  })

  it('lets className override the size width', () => {
    cy.viewport(1200, 600)
    mount(<ComponentUsingModal title="Modal" size="xl" className="w-96" />)
    cy.findByRole('button', { name: 'Open Modal' }).click()
    cy.findByRole('dialog').should('have.css', 'width', '384px')
  })

  it('does not call onClose on Escape or a backdrop click when they are off', () => {
    const onClose = cy.stub().as('onClose')
    mount(
      <Modal
        show
        title="Unsaved form"
        closeOnBackdropClick={false}
        closeOnEscape={false}
        onClose={onClose}
      >
        <p>Unsaved changes</p>
      </Modal>,
    )
    cy.findByRole('dialog').should('be.visible')
    cy.realPress('Escape')
    cy.realPress('Escape')
    cy.get('body').realClick({ x: 4, y: 4 })
    cy.findByRole('dialog').should('be.visible')
    cy.get('@onClose').should('not.have.been.called')
    cy.findByRole('button', { name: 'Close' }).click()
    cy.get('@onClose').should('have.been.calledOnce')
  })

  it('names the dialog after a rich title', () => {
    mount(
      <Modal
        show
        title={
          <span>
            Delete <strong>main</strong>
          </span>
        }
      >
        <p>Contents</p>
      </Modal>,
    )
    cy.findByRole('dialog', { name: 'Delete main' }).within(() => {
      cy.get('strong').should('have.text', 'main')
    })
  })

  it('gives each open modal its own title id', () => {
    mount(
      <>
        <Modal show title="First">
          <p>One</p>
        </Modal>
        <Modal show title="Second">
          <p>Two</p>
        </Modal>
      </>,
    )
    cy.findByRole('dialog', { name: 'First' }).should('exist')
    cy.findByRole('dialog', { name: 'Second' }).should('exist')
  })

  it('leaves focus where the parent moved it on close', () => {
    const FocusElsewhere = () => {
      const [visible, setVisible] = React.useState(false)
      const otherRef = React.useRef<HTMLButtonElement>(null)
      // A layout effect runs before the modal restores focus, so this only
      // passes if the modal respects focus the parent already moved.
      React.useLayoutEffect(() => {
        if (!visible) otherRef.current?.focus()
      }, [visible])
      return (
        <>
          <button onClick={() => setVisible(true)}>Open Modal</button>
          <button ref={otherRef}>Other</button>
          <Modal show={visible} title="Modal" onClose={() => setVisible(false)}>
            <p>Contents</p>
          </Modal>
        </>
      )
    }
    mount(<FocusElsewhere />)
    cy.findByRole('button', { name: 'Open Modal' }).click()
    cy.findByRole('button', { name: 'Close' }).click()
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Other' }).should('have.focus')
  })

  it('returns focus to the trigger when a field in the modal autofocuses', () => {
    const WithAutoFocus = () => {
      const [visible, setVisible] = React.useState(false)
      return (
        <>
          <button onClick={() => setVisible(true)}>Rename</button>
          <Modal
            show={visible}
            title="Rename"
            onClose={() => setVisible(false)}
          >
            <input aria-label="Name" autoFocus />
          </Modal>
        </>
      )
    }
    mount(<WithAutoFocus />)
    cy.findByRole('button', { name: 'Rename' }).click()
    cy.findByRole('textbox', { name: 'Name' }).should('have.focus')
    cy.realPress('Escape')
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Rename' }).should('have.focus')
  })

  it('returns focus to the trigger when an autofocused child re-renders the parent', () => {
    const Field = ({ onMount }: { onMount: () => void }) => {
      const mounted = React.useRef(false)
      React.useLayoutEffect(() => {
        if (mounted.current) return
        mounted.current = true
        onMount()
      })
      return <input autoFocus aria-label="Name" />
    }
    const Rerendering = () => {
      const [show, setShow] = React.useState(false)
      const [, setRenders] = React.useState(0)
      return (
        <>
          <button onClick={() => setShow(true)}>Open Modal</button>
          <Modal show={show} title="Rename" onClose={() => setShow(false)}>
            <Field onMount={() => setRenders((n) => n + 1)} />
          </Modal>
        </>
      )
    }
    mount(<Rerendering />)
    cy.findByRole('button', { name: 'Open Modal' }).click()
    cy.findByRole('textbox', { name: 'Name' }).should('have.focus')
    cy.findByRole('button', { name: 'Close' }).click()
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Open Modal' }).should('have.focus')
  })

  it('returns focus to the first trigger when a modal replaces another', () => {
    const Steps = () => {
      const [step, setStep] = React.useState<0 | 1 | 2>(0)
      return (
        <>
          <button onClick={() => setStep(1)}>Start</button>
          <Modal show={step === 1} title="Step one" onClose={() => setStep(0)}>
            <button onClick={() => setStep(2)}>Next</button>
          </Modal>
          <Modal show={step === 2} title="Step two" onClose={() => setStep(0)}>
            <p>Done</p>
          </Modal>
        </>
      )
    }
    mount(<Steps />)
    cy.findByRole('button', { name: 'Start' }).click()
    cy.findByRole('button', { name: 'Next' }).click()
    cy.findByRole('dialog', { name: 'Step two' }).should('be.visible')
    cy.realPress('Escape')
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Start' }).should('have.focus')
  })

  it('keeps the page locked when the replacing modal comes first in the tree', () => {
    const Steps = () => {
      const [step, setStep] = React.useState<0 | 1 | 2>(0)
      return (
        <>
          <button onClick={() => setStep(1)}>Start</button>
          <Modal show={step === 2} title="Step two" onClose={() => setStep(0)}>
            <p>Done</p>
          </Modal>
          <Modal show={step === 1} title="Step one" onClose={() => setStep(0)}>
            <button onClick={() => setStep(2)}>Next</button>
          </Modal>
        </>
      )
    }
    mount(<Steps />)
    cy.findByRole('button', { name: 'Start' }).click()
    cy.findByRole('button', { name: 'Next' }).click()
    cy.findByRole('dialog', { name: 'Step two' }).should('be.visible')
    cy.get('body').should('have.class', 'cy-modal-overflow-hidden')
    cy.realPress('Escape')
    cy.findByRole('dialog').should('not.exist')
    cy.get('body').should('not.have.class', 'cy-modal-overflow-hidden')
    cy.findByRole('button', { name: 'Start' }).should('have.focus')
  })

  it('keeps focus on the field when it reopens after a repeated Escape', () => {
    mount(
      <Modal show title="Rename" closeOnEscape={false}>
        <input aria-label="Name" autoFocus />
      </Modal>,
    )
    cy.findByRole('textbox', { name: 'Name' }).should('have.focus')
    cy.realPress('Escape')
    // The browser won't let a second Escape be cancelled, so it closes.
    cy.realPress('Escape')
    cy.get('dialog').should('have.prop', 'open', true)
    cy.findByRole('textbox', { name: 'Name' }).should('have.focus')
  })

  it('has no aria-labelledby when the title is only spaces', () => {
    mount(
      <Modal show title="   ">
        <p>Contents</p>
      </Modal>,
    )
    cy.get('dialog').should('not.have.attr', 'aria-labelledby')
  })

  it('gives the title an id with a per-copy prefix', () => {
    mount(
      <Modal show title="Modal">
        <p>Contents</p>
      </Modal>,
    )
    cy.get('dialog')
      .invoke('attr', 'aria-labelledby')
      .should('match', /^cy-modal-[a-z0-9]+-title-\d+$/)
  })

  it('returns focus inside the outer modal when its trigger button is gone', () => {
    const Swapping = () => {
      const [outer, setOuter] = React.useState(false)
      const [inner, setInner] = React.useState(false)
      return (
        <>
          <button onClick={() => setOuter(true)}>Start</button>
          <Modal show={outer} title="Outer" onClose={() => setOuter(false)}>
            {inner ? (
              <p>Waiting for the inner modal</p>
            ) : (
              <button onClick={() => setInner(true)}>Next</button>
            )}
          </Modal>
          <Modal show={inner} title="Inner" onClose={() => setInner(false)}>
            <p>Inner contents</p>
          </Modal>
        </>
      )
    }
    mount(<Swapping />)
    // Real clicks: Chrome groups a dialog opened without a user gesture with
    // the one before it, and one Escape then closes both.
    cy.findByRole('button', { name: 'Start' }).realClick()
    cy.findByRole('button', { name: 'Next' }).realClick()
    cy.findByRole('dialog', { name: 'Inner' }).should('be.visible')
    cy.realPress('Escape')
    cy.findByRole('dialog', { name: 'Inner' }).should('not.exist')
    cy.findByRole('dialog', { name: 'Outer' }).should(($dialog) => {
      expect($dialog[0].contains(document.activeElement)).to.equal(true)
    })
  })

  it('has no aria-labelledby when title is true', () => {
    mount(
      <Modal show title={true} aria-label="Unsaved changes">
        <p>Contents</p>
      </Modal>,
    )
    cy.findByRole('dialog', { name: 'Unsaved changes' })
    mount(
      <Modal show title={true}>
        <p>Contents</p>
      </Modal>,
    )
    cy.get('dialog').should('not.have.attr', 'aria-labelledby')
  })

  describe('a modal rendered inside another', () => {
    const Nested = () => {
      const [outer, setOuter] = React.useState(true)
      const [inner, setInner] = React.useState(false)
      return (
        <Modal
          show={outer}
          title="Outer"
          size="sm"
          onClose={() => setOuter(false)}
        >
          <button onClick={() => setInner(true)}>Open inner</button>
          <Modal
            show={inner}
            title="Inner"
            fullscreen
            onClose={() => setInner(false)}
          >
            <p>Inner contents</p>
          </Modal>
        </Modal>
      )
    }

    beforeEach(() => {
      cy.viewport(1000, 600)
      mount(<Nested />)
      cy.findByRole('button', { name: 'Open inner' }).click()
      cy.findByRole('dialog', { name: 'Inner' }).should('be.visible')
    })

    it('does not close the outer modal on a click inside it', () => {
      // The inner modal's top-left corner lies outside the outer modal's box.
      cy.findByRole('dialog', { name: 'Inner' }).click('topLeft')
      cy.findByRole('dialog', { name: 'Inner' }).should('be.visible')
      cy.get('dialog').should('have.length', 2)
    })

    it('closes only the inner modal on Escape', () => {
      cy.realPress('Escape')
      cy.findByRole('dialog', { name: 'Inner' }).should('not.exist')
      cy.findByRole('dialog', { name: 'Outer' }).should('be.visible')
      cy.findByRole('button', { name: 'Open inner' }).should('have.focus')
    })
  })

  it('does not close on a click on content drawn outside the dialog', () => {
    const onClose = cy.stub().as('closed')
    mount(
      <Modal show title="Overflowing content" onClose={onClose}>
        <button className="fixed bottom-4 left-4">Outside the box</button>
      </Modal>,
    )
    cy.contains('button', 'Outside the box').realClick()
    cy.get('@closed').should('not.have.been.called')
    cy.get('dialog').realClick({ x: 5, y: 5, position: 'topLeft' })
    cy.get('@closed').should('not.have.been.called')
    cy.get('body').realClick({ x: 400, y: 5 })
    cy.get('@closed').should('have.been.calledOnce')
  })

  it('returns focus to an SVG trigger', () => {
    const SvgTrigger = () => {
      const [show, setShow] = React.useState(false)
      return (
        <>
          <svg
            tabIndex={0}
            role="button"
            aria-label="Open Modal"
            width={24}
            height={24}
            onClick={() => setShow(true)}
          >
            <circle cx={12} cy={12} r={10} />
          </svg>
          <Modal show={show} title="Modal" onClose={() => setShow(false)}>
            <p>Contents</p>
          </Modal>
        </>
      )
    }
    mount(<SvgTrigger />)
    cy.findByRole('button', { name: 'Open Modal' }).focus().click()
    cy.findByRole('dialog').should('be.visible')
    cy.findByRole('button', { name: 'Close' }).click()
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Open Modal' }).should('have.focus')
  })

  it('keeps the page locked while a modal from another copy of the package is open', () => {
    // Another copy of the constants bundled in another package keeps its own
    // module state; it shares only what it writes on <body>.
    cy.get('body').then(($body) => {
      $body[0].setAttribute('data-modal-locks', '1')
      $body[0].classList.add('cy-modal-overflow-hidden')
    })
    mountStory({ title: 'Modal' })
    openModal()
    cy.findByRole('button', { name: 'Close' }).click()
    cy.findByRole('dialog').should('not.exist')
    cy.get('body')
      .should('have.class', 'cy-modal-overflow-hidden')
      .and('have.attr', 'data-modal-locks', '1')
      .then(($body) => {
        $body[0].removeAttribute('data-modal-locks')
        $body[0].classList.remove('cy-modal-overflow-hidden')
      })
  })

  it('stays open on repeated Escape after the focused button is removed when closeOnEscape is false', () => {
    const onClose = cy.stub().as('onClose')
    const Saving = () => {
      const [saving, setSaving] = React.useState(false)
      return (
        <Modal show title="Edit" closeOnEscape={false} onClose={onClose}>
          {saving ? (
            <p>Saving…</p>
          ) : (
            <button onClick={() => setSaving(true)}>Save</button>
          )}
        </Modal>
      )
    }
    mount(<Saving />)
    cy.findByRole('button', { name: 'Save' }).realClick()
    cy.contains('Saving…')
    cy.realPress('Escape')
    cy.realPress('Escape')
    cy.realPress('Escape')
    cy.findByRole('dialog', { name: 'Edit' }).should('have.attr', 'open')
    cy.get('@onClose').should('not.have.been.called')
  })

  it('lets createFocusReturn methods be called on their own', () => {
    cy.get('body').then(($body) => {
      const button = document.createElement('button')
      $body[0].appendChild(button)
      button.focus()
      const { capture, restore } = createFocusReturn()
      capture(null)
      button.blur()
      restore()
      expect(document.activeElement).to.equal(button)
      button.remove()
    })
  })

  it('does not scroll the page when a closed modal re-renders', () => {
    const Rerendering = () => {
      const [count, setCount] = React.useState(0)
      return (
        <>
          <button onClick={() => setCount(count + 1)}>Clicked {count}</button>
          <Modal show={false} title="Closed" onClose={() => {}}>
            <p>Contents</p>
          </Modal>
        </>
      )
    }
    cy.window().then((win) => cy.spy(win, 'scrollTo').as('scrollTo'))
    mount(<Rerendering />)
    cy.findByRole('button', { name: 'Clicked 0' }).click()
    cy.findByRole('button', { name: 'Clicked 1' }).click()
    cy.findByRole('button', { name: 'Clicked 2' })
    cy.get('@scrollTo').should('not.have.been.called')
  })

  it('returns focus to the trigger when unmounted while open', () => {
    const Unmounting = () => {
      const [mounted, setMounted] = React.useState(false)
      return (
        <>
          <button onClick={() => setMounted(true)}>Open Modal</button>
          {mounted ? (
            <Modal show title="Modal">
              <button onClick={() => setMounted(false)}>Done</button>
            </Modal>
          ) : null}
        </>
      )
    }
    mount(
      <React.StrictMode>
        <Unmounting />
      </React.StrictMode>,
    )
    cy.findByRole('button', { name: 'Open Modal' }).click()
    cy.findByRole('dialog').should('be.visible')
    cy.findByRole('button', { name: 'Close' }).should('have.focus')
    cy.findByRole('button', { name: 'Done' }).click()
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Open Modal' }).should('have.focus')
  })

  it('stays open and scroll-locked on repeated Escape when the parent keeps it open', () => {
    const onClose = cy.stub().as('onClose')
    mount(
      <Modal show title="Confirm first" onClose={onClose}>
        <p>Unsaved changes</p>
      </Modal>,
    )
    cy.findByRole('dialog').should('be.visible')
    cy.realPress('Escape')
    cy.realPress('Escape')
    cy.get('@onClose').should('have.been.called')
    cy.findByRole('dialog').should('be.visible')
    cy.get('dialog').should('have.prop', 'open', true)
    cy.get('body').should('have.class', 'cy-modal-overflow-hidden')
  })
})

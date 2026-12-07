import { ref } from 'vue'
import { mount } from 'cypress/vue'
import assertions, { type ModalStoryOptions } from '../assertions'
import Modal from './Modal.vue'

describe('<Modal/>', () => {
  function mountStory({
    footer,
    ...options
  }: ModalStoryOptions & { class?: string } = {}) {
    const visibleModal = ref(false)
    mount(() => (
      <div>
        <div class="h-[900px] w-[50px] bg-red-200"></div>
        <button onClick={() => (visibleModal.value = true)}>Open Modal</button>
        <div class="h-[900px] w-[50px] bg-red-200"></div>
        <Modal {...options} v-model:show={visibleModal.value}>
          {{
            default: () => (
              <p>
                Contents of the modal: Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Id perspiciatis hic ad minima ex recusandae
                autem incidunt, perferendis, illo voluptatum repudiandae iste
                voluptate reiciendis quam officiis voluptas laboriosam eligendi
                explicabo!
              </p>
            ),
            ...(footer ? { footer: () => <span>{footer}</span> } : {}),
          }}
        </Modal>
      </div>
    ))
  }

  assertions(mountStory)

  it('lets class override the size width', () => {
    cy.viewport(1200, 600)
    mountStory({ title: 'Modal', size: 'xl', class: 'w-96' })
    cy.findByRole('button', { name: 'Open Modal' }).click()
    cy.findByRole('dialog').should('have.css', 'width', '384px')
  })

  it('does not emit close on Escape or a backdrop click when they are off', () => {
    const visible = ref(false)
    const onClose = cy.stub().as('close')
    mount(() => (
      <div>
        <button onClick={() => (visible.value = true)}>Open Modal</button>
        <Modal
          v-model:show={visible.value}
          title="Unsaved form"
          closeOnBackdropClick={false}
          closeOnEscape={false}
          onClose={onClose}
        >
          <p>Unsaved changes</p>
        </Modal>
      </div>
    ))
    cy.contains('Open Modal').click()
    cy.realPress('Escape')
    cy.realPress('Escape')
    cy.get('body').realClick({ x: 4, y: 4 })
    cy.findByRole('dialog').should('be.visible')
    cy.get('@close').should('not.have.been.called')
    cy.findByRole('button', { name: 'Close' }).click()
    cy.get('@close').should('have.been.calledOnce')
  })

  it('adds a class to the dialog', () => {
    const visible = ref(false)
    mount(() => (
      <div>
        <button onClick={() => (visible.value = true)}>Open Modal</button>
        <Modal
          v-model:show={visible.value}
          title="Modal"
          class="custom-modal-class"
        >
          <p>Content</p>
        </Modal>
      </div>
    ))
    cy.contains('Open Modal').click()
    cy.findByRole('dialog').should('have.class', 'custom-modal-class')
  })

  it('replaces the close icon with the closeIcon slot', () => {
    const visible = ref(false)
    mount(() => (
      <div>
        <button onClick={() => (visible.value = true)}>Open Modal</button>
        <Modal v-model:show={visible.value} title="Modal">
          {{
            default: () => <p>Content</p>,
            closeIcon: () => <span data-cy="custom-close-icon">x</span>,
          }}
        </Modal>
      </div>
    ))
    cy.contains('Open Modal').click()
    cy.findByRole('button', { name: 'Close' }).within(() => {
      cy.get('[data-cy="custom-close-icon"]').should('exist')
      cy.get('svg').should('not.exist')
    })
  })

  it('emits update:show and close on Escape', () => {
    const visible = ref(false)
    const onUpdateShow = cy.stub().as('updateShow')
    const onClose = cy.stub().as('close')
    mount(() => (
      <div>
        <button onClick={() => (visible.value = true)}>Open Modal</button>
        <Modal
          show={visible.value}
          title="Modal"
          onClose={onClose}
          {...({
            'onUpdate:show': (value: boolean) => {
              visible.value = value
              onUpdateShow(value)
            },
          } as Record<string, unknown>)}
        >
          <p>Content</p>
        </Modal>
      </div>
    ))
    cy.contains('Open Modal').click()
    cy.findByRole('dialog').should('be.visible')
    cy.realPress('Escape')
    cy.get('@updateShow').should('have.been.calledWith', false)
    cy.get('@close').should('have.been.calledOnce')
    cy.findByRole('dialog').should('not.exist')
  })

  it('names the dialog after the title slot', () => {
    mount(() => (
      <Modal show>
        {{
          title: () => (
            <span>
              Delete <strong>main</strong>
            </span>
          ),
          default: () => <p>Contents</p>,
        }}
      </Modal>
    ))
    cy.findByRole('dialog', { name: 'Delete main' }).within(() => {
      cy.get('strong').should('have.text', 'main')
    })
  })

  it('gives each modal its own title id', () => {
    mount(() => (
      <div>
        <Modal title="Closed">
          <p>Hidden</p>
        </Modal>
        <Modal show title="Open">
          <p>Shown</p>
        </Modal>
      </div>
    ))
    cy.findByRole('dialog', { name: 'Open' }).should('be.visible')
  })

  it('names the dialog once a title slot appears after mount', () => {
    const loaded = ref(false)
    mount(() => (
      <Modal show>
        {{
          ...(loaded.value ? { title: () => <span>Delete main</span> } : {}),
          default: () => <p>Contents</p>,
        }}
      </Modal>
    ))
    cy.get('dialog').should('not.have.attr', 'aria-labelledby')
    cy.then(() => (loaded.value = true))
    cy.findByRole('dialog', { name: 'Delete main' }).should('be.visible')
    cy.then(() => (loaded.value = false))
    cy.get('dialog').should('not.have.attr', 'aria-labelledby')
  })

  it('lets a camelCase ariaLabel override the title', () => {
    mount(() => (
      <Modal
        show
        title="Delete"
        {...({ ariaLabel: 'Delete the main branch' } as Record<
          string,
          unknown
        >)}
      >
        <p>Contents</p>
      </Modal>
    ))
    cy.findByRole('dialog', { name: 'Delete the main branch' }).should(
      'not.have.attr',
      'aria-labelledby',
    )
  })

  it('returns focus to the trigger when a field in the modal autofocuses', () => {
    const visible = ref(false)
    mount(() => (
      <div>
        <button onClick={() => (visible.value = true)}>Rename</button>
        <Modal v-model:show={visible.value} title="Rename">
          <input aria-label="Name" autofocus />
        </Modal>
      </div>
    ))
    cy.findByRole('button', { name: 'Rename' }).click()
    cy.findByRole('textbox', { name: 'Name' }).should('have.focus')
    cy.realPress('Escape')
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Rename' }).should('have.focus')
  })

  it('returns focus to the first trigger when a modal replaces another', () => {
    const step = ref(0)
    mount(() => (
      <div>
        <button onClick={() => (step.value = 1)}>Start</button>
        <Modal
          show={step.value === 1}
          title="Step one"
          onClose={() => step.value === 1 && (step.value = 0)}
        >
          <button onClick={() => (step.value = 2)}>Next</button>
        </Modal>
        <Modal
          show={step.value === 2}
          title="Step two"
          onClose={() => step.value === 2 && (step.value = 0)}
        >
          <p>Done</p>
        </Modal>
      </div>
    ))
    cy.findByRole('button', { name: 'Start' }).click()
    cy.findByRole('button', { name: 'Next' }).click()
    cy.findByRole('dialog', { name: 'Step two' }).should('be.visible')
    cy.realPress('Escape')
    cy.findByRole('dialog').should('not.exist')
    cy.findByRole('button', { name: 'Start' }).should('have.focus')
  })

  it('opens as a real modal when mounted with show already true', () => {
    mount(() => (
      <Modal show title="Open on mount">
        <p>Contents</p>
      </Modal>
    ))
    cy.get('dialog').should('have.prop', 'open', true)
    cy.get('body').should('have.class', 'cy-modal-overflow-hidden')
  })
})

/// <reference types="cypress" />
import { mount } from 'cypress/vue'
import Accordion from './Accordion/AllStates.vue'
import Button from './Button/AllStates.vue'
import Icon from './Icon/AllStates.vue'
import Spinner from './Spinner/AllStates.vue'
import StatusIcon from './StatusIcon/AllStates.vue'
import Tabs from './Tabs/AllStates.vue'
import Tag from './Tag/AllStates.vue'
import Textbox from './Textbox/AllStates.vue'

// One snapshot per component of the gallery shown at the top of its docs
// page, so every resting variant is reviewed together and the docs galleries
// themselves are covered. Interactive states (open popovers, tooltips,
// modals) stay as targeted snapshots in each component's own spec. Modal and
// Tooltip galleries only show a closed trigger, and the Checkbox gallery is
// Astro, so none of those are mounted here. React-only components are in
// AllStatesReact.cy.ts.
const galleries = {
  Accordion,
  Button,
  Icon,
  Spinner,
  StatusIcon,
  Tabs,
  Tag,
  Textbox,
}

describe('All states galleries (Vue)', { viewportWidth: 1280 }, () => {
  Object.entries(galleries).forEach(([name, gallery]) => {
    it(name, () => {
      mount(gallery)
      cy.get('[data-cy-root]').children().should('have.length.above', 0)
      cy.percySnapshot(`${name} all states - vue`)
    })
  })
})

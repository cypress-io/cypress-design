import Accordion from '@cypress-design/react-accordion'

// `lazy` renders the body on the first open and keeps it mounted after.
export default function LazyBody() {
  return (
    <Accordion title="Accordion title" lazy>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
    </Accordion>
  )
}

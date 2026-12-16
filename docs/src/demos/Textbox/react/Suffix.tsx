import * as React from 'react'
import Textbox from '@cypress-design/react-textbox'
import Button from '@cypress-design/react-button'
import {
  IconActionDeleteMedium,
  IconObjectMagnifyingGlass,
} from '@cypress-design/react-icon'

const specs = ['login.cy.ts', 'logout.cy.ts', 'settings.cy.ts']

// The suffix sits outside the textbox's <label>, so the clear button keeps
// its own click and Tab stop and stays out of the input's accessible name.
export default function Suffix() {
  const [query, setQuery] = React.useState('log')
  const inputRef = React.useRef<HTMLInputElement>(null)
  const matches = specs.filter((spec) => spec.includes(query)).length

  return (
    <Textbox
      ref={inputRef}
      iconLeft={IconObjectMagnifyingGlass}
      placeholder="Search specs"
      aria-label="Search specs"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      suffix={
        query ? (
          <>
            <span className="whitespace-nowrap text-sm text-gray-700">
              {matches} of {specs.length} matches
            </span>
            <Button
              variant="outline-light"
              size="24"
              square
              aria-label="Clear search"
              onClick={() => {
                setQuery('')
                // The button unmounts once the query is empty, so keep focus
                // in the field instead of letting it fall to the page.
                inputRef.current?.focus()
              }}
            >
              <IconActionDeleteMedium />
            </Button>
          </>
        ) : null
      }
    />
  )
}

import * as React from 'react'
import DocMenu from '@cypress-design/react-docmenu'

export default function AllStates() {
  return (
    <DocMenu
      activePath="#item1"
      items={[
        {
          label: 'Page',
          href: '#page',
        },
        {
          label: 'Overview',
          items: [
            { label: 'Overview Item 1', href: '#item1' },
            { label: 'Overview Item 2', href: '#item2' },
          ],
        },
      ]}
    />
  )
}

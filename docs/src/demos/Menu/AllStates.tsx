import * as React from 'react'
import Menu from '@cypress-design/react-menu'
import {
  IconGeneralChatBubble,
  IconAnimatedGeneralChatBubble,
  IconTechnologyServerAlt,
  IconTechnologyGitBranches,
  IconViewPieChart,
  IconAnimatedTechnologyServer,
  IconAnimatedTechnologyGitBranches,
  IconAnimatedViewChart,
  IconObjectGear,
  IconAnimatedObjectGear,
  IconWindowCodeEditor,
} from '@cypress-design/react-icon'

// `icon` is typed for 24px icons only, so wrap icons that also ship a 16px size.
const items: React.ComponentProps<typeof Menu>['items'] = [
  {
    label: 'Runs',
    icon: (props) => <IconTechnologyServerAlt {...props} />,
    iconActive: IconAnimatedTechnologyServer,
    href: '#runs',
  },
  {
    label: 'Reviews',
    icon: (props) => <IconGeneralChatBubble {...props} />,
    iconActive: IconAnimatedGeneralChatBubble,
    href: '#reviews',
  },
  {
    label: 'Branches',
    icon: (props) => <IconTechnologyGitBranches {...props} />,
    iconActive: IconAnimatedTechnologyGitBranches,
    href: '#branches',
  },
  {
    label: 'Insights',
    icon: (props) => <IconViewPieChart {...props} />,
    iconActive: IconAnimatedViewChart,
    href: '#insights',
    items: [
      'Run status',
      'Run duration',
      'Test suite size',
      'Top failures',
      'Slowest tests',
      'Most common errors',
      'Flaky tests',
    ].map((label) => ({
      label,
      href: `#${label.toLowerCase().replace(/ /g, '-')}`,
    })),
  },
  {
    label: 'Specs',
    icon: (props) => <IconWindowCodeEditor {...props} />,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    iconActive: ({ animated, ...props }) => <IconWindowCodeEditor {...props} />,
    href: '#specs',
  },
  {
    label: 'Settings',
    icon: (props) => <IconObjectGear {...props} />,
    iconActive: IconAnimatedObjectGear,
    href: '#settings',
  },
]

export default function AllStates() {
  const [activePath, setActivePath] = React.useState('#runs')
  function onMouseDown(e: React.MouseEvent<HTMLUListElement>) {
    const link = (e.target as HTMLElement).closest('a')
    if (!link) return
    e.preventDefault()
    const hash = link.href.split('#')[1]
    if (hash) setActivePath(`#${hash}`)
  }
  return (
    <Menu activePath={activePath} items={items} onMouseDown={onMouseDown} />
  )
}

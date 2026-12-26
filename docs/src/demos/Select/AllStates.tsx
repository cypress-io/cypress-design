import * as React from 'react'
import Select, {
  SelectOptionList,
  type SelectItem,
  type SelectSize,
  type SelectTheme,
} from '@cypress-design/react-select'
import Button from '@cypress-design/react-button'
import {
  IconUserGeneralOutline,
  IconShapeLightningBolt,
  IconActionInfoOutline,
  IconArrowLeft,
  IconObjectGear,
  IconActionAddSmall,
} from '@cypress-design/react-icon'

const noop = () => {}

const simple: SelectItem[] = [
  { value: 'alpha', label: 'Alpha', iconLeft: IconShapeLightningBolt },
  { value: 'beta', label: 'Beta', iconLeft: IconShapeLightningBolt },
  { value: 'gamma', label: 'Gamma', iconLeft: IconShapeLightningBolt },
]

const withGroups: SelectItem[] = [
  { type: 'headline', label: 'Recent' },
  {
    value: 'alpha',
    label: 'Default',
    tag: 'New',
    iconLeft: IconShapeLightningBolt,
  },
  { value: 'beta', label: 'Selected', iconLeft: IconShapeLightningBolt },
  { type: 'divider' },
  { type: 'headline', label: 'All content types' },
  // `iconRight` mirrors `iconLeft`'s state-aware coloring (gray default →
  // indigo on hover/focus/active/selected → muted on disabled).
  {
    value: 'delta',
    label: 'With icon right',
    iconLeft: IconShapeLightningBolt,
    iconRight: IconObjectGear,
  },
  {
    value: 'epsilon',
    label: 'Disabled',
    disabled: true,
    iconLeft: IconShapeLightningBolt,
  },
]

const checkboxItems: SelectItem[] = ['A', 'B', 'C'].map((letter) => ({
  type: 'checkbox',
  value: letter.toLowerCase(),
  label: `Option ${letter}`,
  subText: 'Secondary text',
}))

const userItems: SelectItem[] = [
  {
    type: 'user',
    value: 'u1',
    label: 'Maya Patel',
    secondary: 'maya@example.com',
    iconLeft: IconUserGeneralOutline,
  },
  {
    type: 'user',
    value: 'u2',
    label: 'Jordan Lee',
    secondary: 'jordan@example.com — Enterprise SSO',
    iconLeft: IconUserGeneralOutline,
  },
  {
    type: 'user',
    value: 'u3',
    label: 'Sam Rivera',
    secondary: 'sam@example.com',
    iconLeft: IconUserGeneralOutline,
  },
]

const addButton: SelectItem = {
  type: 'button',
  key: 'add',
  label: 'Add new',
  iconLeft: IconActionAddSmall,
  onClick: noop,
}

// Groups, checkbox rows, user rows, and a button row in one list, so a
// single panel shows every content type in context.
const withMixedContent: SelectItem[] = [
  ...withGroups,
  { type: 'divider' },
  ...checkboxItems,
  { type: 'divider' },
  ...userItems,
  { type: 'divider' },
  addButton,
]

const withButton: SelectItem[] = [...simple, { type: 'divider' }, addButton]

const long: SelectItem[] = Array.from({ length: 24 }, (_, i) => ({
  value: `item-${i}`,
  label: `Item ${i + 1}`,
}))

const headerTabs = [
  { id: 'all', label: 'All' },
  { id: 'mine', label: 'Mine' },
]

// `!static !mt-0 !z-auto` overrides the popover's absolute positioning so
// the panels flow inline in this preview grid. Real usage doesn't need it.
const PREVIEW_PANEL = '!static !mt-0 !z-auto'

const previewSelected = 'beta'

function SimplePanel({
  theme,
  size,
}: {
  theme?: SelectTheme
  size?: SelectSize
}) {
  return (
    <SelectOptionList
      theme={theme}
      size={size}
      items={simple}
      value={previewSelected}
      onSelect={noop}
      className={PREVIEW_PANEL}
    />
  )
}

interface MixedPanelProps {
  theme?: SelectTheme
  size?: SelectSize
  value: string | undefined
  onSelect: (item: SelectItem) => void
  tab: string
  onTabChange: (id: string) => void
}

function MixedPanel({
  theme,
  size,
  value,
  onSelect,
  tab,
  onTabChange,
}: MixedPanelProps) {
  const [search, setSearch] = React.useState('')
  const dark = theme === 'dark'
  return (
    <SelectOptionList
      theme={theme}
      size={size}
      items={withMixedContent}
      value={value}
      onSelect={onSelect}
      headerButton={{
        iconLeft: IconArrowLeft,
        onClick: noop,
        ariaLabel: 'Go back',
      }}
      headerIconLeft={IconShapeLightningBolt}
      headerTitle="Header headline"
      headerTag="New"
      headerTabs={headerTabs}
      headerActiveTab={tab}
      onHeaderTabChange={onTabChange}
      searchable
      searchValue={search}
      onSearchValueChange={setSearch}
      searchAutoFocus={false}
      className={PREVIEW_PANEL}
      footer={
        <span className="flex items-start gap-2">
          <IconActionInfoOutline
            size="16"
            className={`mt-0.5 shrink-0 ${dark ? 'text-gray-400' : 'text-gray-600'}`}
          />
          <span
            className={`text-sm leading-5 ${dark ? 'text-gray-400' : 'text-gray-700'}`}
          >
            Selecting{' '}
            <span
              className={`font-medium ${dark ? 'text-gray-100' : 'text-gray-900'}`}
            >
              “All Projects”
            </span>{' '}
            ensures all future projects are assigned to this team.
          </span>
        </span>
      }
    />
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
      {children}
    </p>
  )
}

export default function AllStates() {
  const [v1, setV1] = React.useState<string | undefined>()
  const [v2, setV2] = React.useState<string | undefined>('beta')
  const [v3, setV3] = React.useState<string | undefined>()
  const [v4, setV4] = React.useState<string | undefined>()
  const [v5, setV5] = React.useState<string | undefined>()
  const [v6, setV6] = React.useState<string | undefined>('u2')
  const [v7, setV7] = React.useState<string | undefined>()
  const [v8, setV8] = React.useState<string | undefined>()
  const [v9, setV9] = React.useState<string | undefined>()
  const [tab, setTab] = React.useState('all')

  // Checkbox rows toggle off when clicked again; other rows select normally.
  const [mixedSelected, setMixedSelected] = React.useState<string | undefined>(
    'beta',
  )
  function onMixedSelect(item: SelectItem) {
    if (!('value' in item) || item.value === undefined) return
    if (item.type === 'checkbox' && mixedSelected === item.value) {
      setMixedSelected(undefined)
    } else {
      setMixedSelected(item.value)
    }
  }
  const mixed = {
    value: mixedSelected,
    onSelect: onMixedSelect,
    tab,
    onTabChange: setTab,
  }

  const grid = (theme: SelectTheme | undefined, labelClass: string) => (
    <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-4">
      <div>
        <p className={`mb-1 text-xs uppercase tracking-wide ${labelClass}`}>
          default
        </p>
        <SimplePanel theme={theme} />
      </div>
      <div className="col-span-2">
        <p className={`mb-1 text-xs uppercase tracking-wide ${labelClass}`}>
          all content types + footer
        </p>
        <MixedPanel theme={theme} {...mixed} />
      </div>
      {/* Size-40 mirrors of the tiles above, so row heights can be compared.
          `md:col-start-1` starts a new grid row. */}
      <div className="md:col-start-1">
        <p className={`mb-1 text-xs uppercase tracking-wide ${labelClass}`}>
          default — size 40
        </p>
        <SimplePanel theme={theme} size="40" />
      </div>
      <div className="col-span-2">
        <p className={`mb-1 text-xs uppercase tracking-wide ${labelClass}`}>
          all content types + footer — size 40
        </p>
        <MixedPanel theme={theme} size="40" {...mixed} />
      </div>
    </div>
  )

  return (
    <>
      <Eyebrow>Expanded panels — content types</Eyebrow>
      <div className="mb-2 rounded bg-white p-4">
        {grid(undefined, 'text-gray-500')}
      </div>

      <Eyebrow>Expanded panels — dark mode</Eyebrow>
      <div className="mb-4 rounded bg-gray-1000 p-4">
        {grid('dark', 'text-gray-600')}
      </div>

      <Eyebrow>Interactive triggers</Eyebrow>
      <div className="mb-4 rounded bg-white p-4">
        <div className="flex flex-wrap items-start gap-6">
          <Select
            items={simple}
            value={v1}
            onChange={setV1}
            placeholder="Pick one"
          />
          <Select
            items={simple}
            value={v2}
            onChange={setV2}
            placeholder="Pre-selected"
          />
          <Select items={simple} placeholder="Disabled" disabled />
          <Select items={simple} size="32" placeholder="Size 32" />
          <Select items={simple} size="40" placeholder="Size 40" />
          <Select
            items={withGroups}
            value={v3}
            onChange={setV3}
            placeholder="Groups + tag + disabled"
            minWidth={240}
          />
          <Select
            items={checkboxItems}
            value={v4}
            onChange={setV4}
            placeholder="Checkbox rows"
            minWidth={240}
          />
          <Select
            items={userItems}
            value={v6}
            onChange={setV6}
            placeholder="Assignee"
            minWidth={280}
          />
          <Select
            items={withButton}
            value={v5}
            onChange={setV5}
            placeholder="Items + action"
            minWidth={240}
          />
          <Select
            items={withGroups}
            value={v7}
            onChange={setV7}
            placeholder="With header + footer"
            headerTitle="Header headline"
            headerTabs={headerTabs}
            headerActiveTab={tab}
            onHeaderTabChange={setTab}
            searchable
            footerLabel="Showing 3 of 12"
            footerAction={{ label: 'Manage', onClick: noop }}
            maxHeight={320}
            minWidth={280}
          />
          <Select
            items={simple}
            value={v9}
            onChange={setV9}
            minWidth={200}
            trigger={({ open, toggle }) => (
              <Button aria-expanded={open} onClick={toggle}>
                <IconActionAddSmall size="16" interactiveColorsOnGroup />
                Add new
              </Button>
            )}
          />
        </div>
      </div>

      <Eyebrow>Alignment (right) + maxHeight (scroll)</Eyebrow>
      <div className="mb-4 rounded bg-white p-4">
        <div className="flex justify-end">
          <Select
            items={long}
            value={v8}
            onChange={setV8}
            placeholder="24 items, scroll"
            align="right"
            maxHeight={240}
            minWidth={220}
          />
        </div>
      </div>

      <Eyebrow>Dark mode — interactive triggers</Eyebrow>
      <div className="mb-4 rounded bg-gray-1000 p-4">
        <div className="flex flex-wrap items-start gap-6">
          <Select
            theme="dark"
            items={withGroups}
            placeholder="Dark — groups"
            triggerVariant="outline-dark"
            minWidth={240}
          />
          <Select
            theme="dark"
            items={userItems}
            placeholder="Dark — users"
            triggerVariant="outline-dark"
            minWidth={280}
          />
        </div>
      </div>
    </>
  )
}

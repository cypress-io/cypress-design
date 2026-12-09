# Table

## Install

```bash
npm install @cypress-design/react-table
```

or with yarn

```bash
yarn add @cypress-design/react-table
```

## Usage

```ts
import Table, { type TableColumn } from '@cypress-design/react-table'
```

```tsx
import Table, { type TableColumn } from '@cypress-design/react-table'

type User = { id: string; name: string; calls: number }

const columns: TableColumn<User>[] = [
  { key: 'name', label: 'User', sortable: true },
  {
    key: 'calls',
    label: 'Calls',
    align: 'right',
    sortable: true,
    firstSortDirection: 'descending',
  },
]

const rows: User[] = [
  { id: 'jordan', name: 'Jordan Lee', calls: 480 },
  { id: 'maya', name: 'Maya Patel', calls: 431 },
]

export default () => (
  <Table
    aria-label="Usage"
    defaultSort={{ key: 'calls', direction: 'descending' }}
    columns={columns}
    rows={rows}
  />
)
```

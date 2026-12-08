import * as React from 'react'
import ProgressBar from '@cypress-design/react-progressbar'

const sizes = ['6', '8', '12'] as const
const colors = [
  'indigo',
  'indigo-light',
  'purple',
  'teal',
  'jade',
  'red',
  'orange',
  'gray',
] as const
const segments = [
  { value: 233, label: 'Open mode' },
  { value: 179, label: 'Run mode', color: 'teal' as const },
]

export default function AllStates() {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="rounded bg-white p-4">
        <h3 className="mb-2 text-sm font-medium text-gray-500">Sizes</h3>
        <div className="flex flex-col gap-3">
          {sizes.map((size) => (
            <ProgressBar
              key={size}
              size={size}
              value={36}
              aria-label={`${size}px bar`}
            />
          ))}
        </div>
      </section>

      <section className="rounded bg-white p-4">
        <h3 className="mb-2 text-sm font-medium text-gray-500">Colors</h3>
        <div className="flex flex-col gap-3">
          {colors.map((color) => (
            <ProgressBar
              key={color}
              color={color}
              value={60}
              aria-label={`${color} bar`}
            />
          ))}
        </div>
      </section>

      <section className="rounded bg-white p-4">
        <h3 className="mb-2 text-sm font-medium text-gray-500">Active</h3>
        <ProgressBar value={36} active aria-label="Uploading test results" />
      </section>

      <section className="rounded bg-white p-4">
        <h3 className="mb-2 text-sm font-medium text-gray-500">Segments</h3>
        <ProgressBar
          max={412}
          segments={segments}
          aria-label="Test runs by mode"
        />
      </section>

      <section className="rounded bg-gray-1000 p-4">
        <h3 className="mb-2 text-sm font-medium !text-gray-300">Dark theme</h3>
        <div className="flex flex-col gap-3">
          {colors.map((color) => (
            <ProgressBar
              key={color}
              theme="dark"
              color={color}
              value={60}
              aria-label={`${color} bar, dark`}
            />
          ))}
          <ProgressBar
            theme="dark"
            max={412}
            segments={segments}
            aria-label="Test runs by mode, dark"
          />
        </div>
      </section>
    </div>
  )
}

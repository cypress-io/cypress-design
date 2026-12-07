import * as React from 'react'
import RunResults from '@cypress-design/react-runresults'

const counts = { passed: 22, failed: 4, skipped: 0, pending: 1 }
const links = {
  passed: '#passed',
  failed: '#failed',
  pending: '#pending',
  flaky: '#flaky',
}

export default function AllStates() {
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-500">Default</h3>
        <RunResults {...counts} />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-500">
          Expanded (zeros shown)
        </h3>
        <RunResults {...counts} pending={0} expanded />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-500">With flaky</h3>
        <RunResults {...counts} flaky={3} />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-500">
          With self-healed
        </h3>
        <RunResults {...counts} selfHealed={2} showSelfHealed />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-500">
          Flaky and self-healed
        </h3>
        <RunResults {...counts} flaky={3} selfHealed={2} showSelfHealed />
      </section>

      <section>
        <h3 className="mb-2 text-sm font-medium text-gray-500">Linked stats</h3>
        <RunResults {...counts} flaky={3} links={links} />
      </section>

      <section className="rounded bg-gray-900 p-4">
        <h3 className="mb-2 text-sm font-medium text-gray-300">Dark theme</h3>
        <div className="flex flex-col gap-3">
          <div>
            <h4 className="mb-1 text-xs font-medium text-gray-400">
              Default background
            </h4>
            <RunResults {...counts} flaky={3} links={links} theme="dark" />
          </div>
          <div>
            <h4 className="mb-1 text-xs font-medium text-gray-400">
              Custom background
            </h4>
            <RunResults
              {...counts}
              flaky={3}
              links={links}
              theme="dark"
              pillClassName="bg-gray-900"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

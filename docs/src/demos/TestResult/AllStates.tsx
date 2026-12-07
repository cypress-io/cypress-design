import * as React from 'react'
import TestResult from '@cypress-design/react-testresult'
import Button from '@cypress-design/react-button'
import { TestResults } from '@cypress-design/constants-testresult'
import {
  IconActionTestReplay,
  IconChevronRightSmall,
} from '@cypress-design/react-icon'

export default function AllStates() {
  return (
    <div className="max-h-96 overflow-hidden overflow-y-auto bg-white p-4">
      {TestResults.map(({ groups, ...tr }) => (
        <TestResult
          key={tr.id}
          {...tr}
          groups={groups?.map((group) => (
            <div
              key={group}
              className="flex items-center border border-t-0 border-gray-100 px-4 py-2.5 first:border-t"
            >
              <span className="flex-1">{group}</span>
              <Button
                variant="outline-light"
                size="32"
                className="h-8 !px-2 @lg/test-result:!px-3"
              >
                <IconActionTestReplay />
                <span className="ml-2 hidden @lg/test-result:inline">
                  Test Replay
                </span>
              </Button>
            </div>
          ))}
        >
          {groups ? (
            <Button
              variant="outline-light"
              size="32"
              className="hidden h-8 !px-2 @xl/test-result:inline-block"
            >
              <IconChevronRightSmall strokeColor="gray-500" />
            </Button>
          ) : (
            <Button
              variant="outline-light"
              size="32"
              className="h-8 !px-2 @lg/test-result:!px-3"
            >
              <IconActionTestReplay />
              <span className="ml-2 hidden @lg/test-result:inline">
                Test Replay
              </span>
            </Button>
          )}
        </TestResult>
      ))}
    </div>
  )
}

import RunResults from '@cypress-design/react-runresults'

// `runStatus` adds a pill ahead of the counts. `href` links the `#N`;
// `variant: 'link'` turns the border the status color on hover.
export default function RunStatus() {
  return (
    <div className="flex flex-col items-start gap-4">
      <RunResults
        runStatus={{
          buildNumber: 468,
          status: 'passed',
          branch: 'develop',
          variant: 'link',
          href: '#run-468',
        }}
        passed={22}
        failed={4}
        pending={1}
      />
      <RunResults
        runStatus={{ buildNumber: 469, status: 'failed', branch: 'main' }}
        passed={20}
        failed={6}
      />
      <RunResults runStatus={{ buildNumber: 470, status: 'running' }} />
    </div>
  )
}

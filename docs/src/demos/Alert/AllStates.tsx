import * as React from 'react'
import Alert from '@cypress-design/react-alert'

export default function AllStates() {
  return (
    <Alert
      title={
        <>
          This is an <code>info</code> message
        </>
      }
    >
      <p>This is the body of the alert.</p>
    </Alert>
  )
}

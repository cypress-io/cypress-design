import { useState } from 'react'
import Button from '@cypress-design/react-button'
import { IconActionQuestionMarkCircle } from '@cypress-design/react-icon'

export default function Loading() {
  const [loading, setLoading] = useState(false)
  const start = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    // `loading` disables the button, sets aria-busy and keeps its width.
    // A spinning loading icon replaces a leading icon, or covers the label when there's none.
    <div className="flex flex-wrap gap-4">
      <Button loading={loading} onClick={start}>
        <IconActionQuestionMarkCircle className="mr-2" fillColor="indigo-400" />
        Button
      </Button>
      <Button variant="outline-indigo" loading={loading} onClick={start}>
        Button
      </Button>
    </div>
  )
}

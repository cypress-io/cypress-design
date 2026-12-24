import * as React from 'react'
import {
  CypressMark,
  CypressLockUp,
  CypressWatermark,
} from '@cypress-design/react-logo'

export default function AllStates() {
  return (
    <>
      <div className="mb-6 flex items-center justify-center gap-8">
        <div className="p-4">
          <CypressMark className="size-12 text-gray-500" />
        </div>
        <div className="p-4">
          <CypressMark className="size-12" variant="color-dark" />
        </div>
        <div className="rounded bg-gray-1000 p-4">
          <CypressMark className="size-12" variant="color-white" />
        </div>
        <div className="rounded bg-gray-1000 p-4">
          <CypressWatermark className="size-12" dark={false} />
        </div>
        <div className="p-4">
          <CypressWatermark className="size-12" dark />
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <div className="p-4">
          <CypressLockUp className="h-12 w-auto" />
        </div>
        <div className="rounded bg-gray-1000 p-4">
          <CypressLockUp className="h-12 w-auto" variant="white" />
        </div>
        <div className="p-4">
          <CypressLockUp className="h-12 w-auto" variant="color-dark" />
        </div>
        <div className="rounded bg-gray-1000 p-4">
          <CypressLockUp className="h-12 w-auto" variant="color-white" />
        </div>
      </div>
    </>
  )
}

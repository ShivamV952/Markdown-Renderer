import React from 'react'

// Table wrapper (handles overflow)
export const TableRenderer = ({ children }: any) => (
  <div className="my-4 w-full overflow-x-auto">
    <div className="inline-block max-w-full align-middle">
      <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-neutral-700">
        <table className="border-collapse text-sm">
          {children}
        </table>
      </div>
    </div>
  </div>
)
// Header cell
export const ThRenderer = ({ children }: any) => (
  <th className="border border-gray-300 px-4 py-2 text-left font-semibold bg-gray-100 dark:bg-neutral-800 dark:border-neutral-600">
    {children}
  </th>
)

// Data cell
export const TdRenderer = ({ children }: any) => (
  <td className="border border-gray-300 px-4 py-2 dark:border-neutral-600">
    {children}
  </td>
)
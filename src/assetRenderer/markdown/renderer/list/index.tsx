export const UlRenderer = ({ children, ...props }: any) => {
  return (
    <ul
      className="list-disc pl-5 my-2 space-y-1 marker:text-gray-400 dark:marker:text-gray-500"
      {...props}
    >
      {children}
    </ul>
  )
}

export const OlRenderer = ({ children, ...props }: any) => {
  return (
    <ol
      className="list-decimal pl-5 my-2 space-y-1 marker:text-gray-400 dark:marker:text-gray-500"
      {...props}
    >
      {children}
    </ol>
  )
}

export const LiRenderer = ({ children, checked, ...props }: any) => {
  const isTaskItem = typeof checked === "boolean"

  // ✅ Task list (GitHub style)
  if (isTaskItem) {
    return (
      <li className="flex items-start gap-2 my-1">
        <input
          type="checkbox"
          checked={checked}
          readOnly
          className="mt-1 h-4 w-4 accent-black dark:accent-white cursor-default"
        />
        <span className="flex-1 leading-6">{children}</span>
      </li>
    )
  }

  // ✅ Normal list item
  return (
    <li
      className="ml-1 leading-6 marker:text-gray-400 dark:marker:text-gray-500"
      {...props}
    >
      {children}
    </li>
  )
}
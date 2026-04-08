import React from 'react'

/** Prism / highlight.js style: `language-ts`, `language-c++`, etc. */
const LANGUAGE_CLASS = /language-([^\s]+)/

function flattenCodeText(children: React.ReactNode): string {
	if (children === null || children === undefined || typeof children === 'boolean') return ''
	if (typeof children === 'string' || typeof children === 'number') return String(children)
	if (Array.isArray(children)) return children.map(flattenCodeText).join('')
	if (React.isValidElement(children)) {
		const nested = (children.props as { children?: React.ReactNode }).children
		if (nested !== null && nested !== undefined) return flattenCodeText(nested)
	}
	return ''
}

export type MarkdownCodeProps = React.HTMLAttributes<HTMLElement> & {
	inline?: boolean
	children?: React.ReactNode
	/** react-markdown / hast extra; must not reach the DOM */
	node?: unknown
	/** When true, skip “code block” chrome (still plain text only — no script execution). */
	disableCode?: boolean
}

const CodeRenderer = ({
	inline,
	className,
	children,
	node: _node,
	disableCode,
	...rest
}: MarkdownCodeProps) => {
	const code = flattenCodeText(children).replace(/\n$/, '')

	if (disableCode) {
		if (inline) {
			return (
				<span className="break-all rounded border border-dashed border-gray-300 px-1 py-0.5 text-sm dark:border-neutral-600">
					{code}
				</span>
			)
		}
		return (
			<pre className="my-2 overflow-x-auto whitespace-pre-wrap rounded border border-dashed border-gray-300 bg-gray-50 p-3 text-sm dark:border-neutral-600 dark:bg-neutral-900/40">
				<code className="block bg-transparent font-mono text-inherit">{code}</code>
			</pre>
		)
	}

	if (inline) {
		return (
			<code
				{...rest}
				className='break-all rounded bg-gray-100 px-1 py-0.5 dark:bg-neutral-800'
			>
				{code}
			</code>
		)
	}

	const language = LANGUAGE_CLASS.exec(className || '')?.[1]

	return (
		<pre className="my-2 overflow-x-auto rounded bg-gray-900 p-3 text-white dark:bg-neutral-950">
			<code
				{...rest}
				{...(language ? { 'data-language': language } : {})}
				className={'block font-mono text-sm'}
			>
				{code}
			</code>
		</pre>
	)
}

export default CodeRenderer
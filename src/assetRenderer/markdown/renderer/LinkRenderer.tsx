import React from 'react'

const DANGEROUS_PROTOCOL = /^\s*(javascript|vbscript):/i
/** `data:` navigations (e.g. `data:text/html`) are an XSS / phishing footgun in anchors. */
const BLOCKED_LINK_PREFIX = /^\s*data:/i

type MarkdownLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
	/** react-markdown / hast extra; must not reach the DOM */
	node?: unknown
}

const LinkRenderer = ({ href = '', children, node: _node, ...rest }: MarkdownLinkProps) => {
	const trimmedHref = typeof href === 'string' ? href.trim() : ''

	if (
		!trimmedHref ||
		DANGEROUS_PROTOCOL.test(trimmedHref) ||
		BLOCKED_LINK_PREFIX.test(trimmedHref)
	) {
		return <span>{children}</span>
	}

	const isExternal = /^https?:\/\//.test(trimmedHref) || /^\/\//.test(trimmedHref)

	return (
		<a
			{...rest}
			href={trimmedHref}
			target={isExternal ? '_blank' : undefined}
			rel={isExternal ? 'noopener noreferrer' : rest.rel}
		>
			{children}
		</a>
	)
}

export default LinkRenderer
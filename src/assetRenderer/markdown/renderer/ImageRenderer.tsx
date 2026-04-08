import React, { useState } from 'react'

/** Blocks script URLs and obfuscated casing; allows common safe data:image/* only (not arbitrary data: HTML). */
const DANGEROUS_PROTOCOL = /^\s*(javascript|vbscript):/i
const SAFE_DATA_IMAGE = /^data:image\/(png|jpe?g|gif|webp|bmp|svg\+xml);/i

function isSafeImageSrc(raw: string): boolean {
	const src = raw.trim()
	if (!src) return false
	if (DANGEROUS_PROTOCOL.test(src)) return false
	if (/^data:/i.test(src)) return SAFE_DATA_IMAGE.test(src)
	return true
}

type MarkdownImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
	/** react-markdown / hast extra; must not reach the DOM */
	node?: unknown
}

const ImageRenderer = ({ src = '', alt, node: _node, style, ...rest }: MarkdownImageProps) => {
	const [error, setError] = useState(false)

	const trimmedSrc = typeof src === 'string' ? src.trim() : ''
	const safeSrc = trimmedSrc && isSafeImageSrc(trimmedSrc)

	if (!trimmedSrc || error || !safeSrc) {
		return <div className="text-sm text-gray-400">Image not available</div>
	}

	// Preserve alt="" for decorative images (WCAG); only default when alt is absent.
	const altText = alt === undefined || alt === null ? 'image' : alt

	return (
		<img
			{...rest}
			src={trimmedSrc}
			alt={altText}
			loading="lazy"
			decoding="async"
			onError={() => setError(true)}
			style={{ maxWidth: '100%', height: 'auto', ...style }}
		/>
	)
}

export default ImageRenderer
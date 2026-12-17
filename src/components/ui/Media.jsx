import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import variants from '../../data/imageVariants.json'

// Astryx has no Image primitive yet; its templates style the <img> inline, so do we.
const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }
const frame = { borderRadius: 'var(--radius-container)', overflow: 'hidden', boxShadow: 'var(--shadow-low, none)' }

/** A screenshot in a rounded frame at a fixed ratio. */
/** Smaller copies made by scripts/image-variants.py, so phones don't download desktop-size screenshots. */
const srcSetFor = (src) => variants[src]?.map(([u, w]) => `${u} ${w}w`).join(', ')

export default function Media({ image, ratio, eager = false, alt, sizes = '(max-width: 768px) 100vw, 50vw' }) {
  if (!image) return null
  const srcSet = srcSetFor(image.src)
  return (
    <AspectRatio ratio={ratio ?? image.width / image.height} style={frame}>
      <img
        src={image.src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt ?? ''}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        style={fill}
      />
    </AspectRatio>
  )
}

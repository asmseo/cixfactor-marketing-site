const LOGO_SRC = '/cixfactor-logo.webp'
const INTRINSIC_W = 581
const INTRINSIC_H = 178
const MARK_WIDTH_FRAC = 0.26

function logoImgProps(size: number) {
  const h = size
  const w = Math.round((size * INTRINSIC_W) / INTRINSIC_H)
  return { width: w, height: h }
}

export default function LogoMark({
  size = 34,
  priority = false,
  variant = 'full',
}: {
  size?: number
  priority?: boolean
  variant?: 'full' | 'mark'
}) {
  const { width, height } = logoImgProps(size)

  const img = (
    <img
      src={LOGO_SRC}
      alt=""
      width={INTRINSIC_W}
      height={INTRINSIC_H}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      loading={priority ? 'eager' : 'lazy'}
      className="logo-mark-image"
      style={{ height, width: 'auto', maxWidth: 'none', display: 'block' }}
    />
  )

  if (variant === 'full') {
    return img
  }

  const layoutW = Math.max(1, Math.round(width * MARK_WIDTH_FRAC))

  return (
    <span className="logo-mark logo-mark-crop" style={{ width: layoutW, height }}>
      {img}
    </span>
  )
}

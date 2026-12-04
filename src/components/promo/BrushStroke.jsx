import { useId } from 'react'

/**
 * Painted brush-stroke accent (pure SVG, no image files). The rough, dry-brush edge comes
 * from an SVG turbulence filter. Used behind headings on promo pages.
 */
export default function BrushStroke({ color = '#F26A21', seed = 3, className = '', style }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 120"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      style={style}
    >
      <defs>
        <filter id={`brush-${id}`} x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.9" numOctaves="3" seed={seed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#brush-${id})`} fill={color}>
        <path d="M14 70 C 90 34, 210 30, 330 36 S 540 30, 588 46 C 592 60, 580 78, 560 82 C 450 96, 300 92, 180 96 S 40 104, 18 92 C 8 86, 8 76, 14 70 Z" />
        <path opacity="0.55" d="M40 56 C 160 44, 300 44, 440 46 S 560 50, 580 56 L 576 62 C 450 58, 300 58, 160 60 S 60 64, 40 62 Z" />
      </g>
    </svg>
  )
}

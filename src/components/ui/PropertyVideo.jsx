import { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import assetUrl from '../../utils/assetUrl'

/**
 * Vertical (9:16) property video with a thumbnail + play button.
 * Nothing is downloaded until the visitor presses play (preload="none");
 * after that the browser's own controls are shown. Never autoplays.
 *
 * video: { src, poster, title, playLabel }
 */
export default function PropertyVideo({ video, className = '' }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  const play = () => {
    setStarted(true)
    ref.current?.play()?.catch(() => {})
  }

  // Back to the thumbnail (close button is only shown in the wide desktop hero frame)
  const close = () => {
    const v = ref.current
    if (v) {
      v.pause()
      v.currentTime = 0
    }
    setStarted(false)
  }

  return (
    <div
      className={`property-video relative aspect-[9/16] overflow-hidden rounded-[14px] bg-navy-950 shadow-[0_24px_50px_-18px_rgba(3,18,44,0.65)] ring-1 ring-white/40 ${
        video.posterWide ? 'property-video--has-wide' : ''
      } ${className}`}
      data-started={started ? '' : undefined}
      style={video.posterWidePosition ? { '--pv-wide-pos': video.posterWidePosition } : undefined}
    >
      <video
        ref={ref}
        src={assetUrl(video.src)}
        poster={video.poster ? assetUrl(video.poster) : undefined}
        preload="none"
        playsInline
        controls={started && !failed}
        controlsList="nodownload"
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover"
        style={video.posterPosition ? { objectPosition: video.posterPosition } : undefined}
        aria-label={video.title || 'Property video tour'}
      />

      {!started && (
        <>
          {video.poster && (
            <>
              {/* Blurred backdrop: only visible when the frame is wider than the portrait thumbnail (wide desktop frame) */}
              <img
                src={assetUrl(video.poster)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="property-video__backdrop absolute inset-0 hidden h-full w-full scale-110 object-cover blur-2xl"
              />
              <picture>
                {video.posterWide && (
                  <source media="(min-width: 1024px) and (orientation: landscape)" srcSet={assetUrl(video.posterWide)} />
                )}
                <img
                  src={assetUrl(video.poster)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="property-video__poster absolute inset-0 h-full w-full object-cover"
                  style={video.posterPosition ? { objectPosition: video.posterPosition } : undefined}
                />
              </picture>
            </>
          )}
          <div aria-hidden="true" className="property-video__shade absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-navy-950/20" />
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-white focus-visible:outline-none"
            aria-label={`Play ${video.title || 'property video tour'}`}
          >
            <span className="property-video__play flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-gold-300">
              <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-current" />
            </span>
            {video.playLabel && (
              <span className="property-video__label absolute inset-x-3 bottom-4 text-center text-[13px] font-semibold uppercase tracking-[0.16em] [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
                {video.playLabel}
              </span>
            )}
          </button>
        </>
      )}

      {started && (
        <button
          type="button"
          onClick={close}
          className="property-video__close absolute right-2.5 top-2.5 z-10 hidden h-9 w-9 items-center justify-center rounded-full bg-navy-950/70 text-white ring-1 ring-white/40 backdrop-blur-sm transition-colors hover:bg-navy-950/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          aria-label="Close video"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      )}

      {failed && (
        <p className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-white/80">Video unavailable</p>
      )}
    </div>
  )
}

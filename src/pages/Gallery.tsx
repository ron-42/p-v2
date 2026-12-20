import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { getLenis } from '../hooks/useSmoothScroll'
import { Endurance } from '../components/visuals/Endurance'
import { MiddleOut } from '../components/visuals/MiddleOut'
import { Skeleton } from '../components/Skeleton'
import { photos, type Photo } from '../lib/content'

function Thumb({ photo, onOpen }: { photo: Photo; onOpen: () => void }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block aspect-square overflow-hidden rounded-md"
      aria-label={photo.caption ?? 'Open photo'}
    >
      {!loaded && (
        <>
          <Skeleton className="absolute inset-0 rounded-md" />
          <span className="absolute inset-0 flex items-center justify-center">
            <Endurance size={36} />
          </span>
        </>
      )}
      <img
        // On a prerendered page the image can load before React attaches onLoad.
        ref={(el) => {
          if (el?.complete) setLoaded(true)
        }}
        src={photo.thumb}
        alt={photo.caption ?? ''}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={[
          'h-full w-full cursor-zoom-in object-cover',
          'transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.03]',
          loaded ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      />
    </button>
  )
}

function LightboxImage({ photo }: { photo: Photo }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative flex items-center justify-center">
      {!loaded && (
        <div className="flex h-[60dvh] w-[80vw] max-w-sm items-center justify-center">
          <Endurance size={88} caption className="text-white/70" />
        </div>
      )}
      <img
        src={photo.src}
        alt={photo.caption ?? ''}
        onLoad={() => setLoaded(true)}
        className={[
          'max-h-[80dvh] max-w-full rounded-md object-contain',
          'transition-opacity duration-300',
          loaded ? 'opacity-100' : 'absolute opacity-0',
        ].join(' ')}
      />
    </div>
  )
}

function Lightbox({
  photo,
  count,
  onClose,
  onPrev,
  onNext,
}: {
  photo: Photo
  count: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  // Portalled to <body>: Layout's page wrapper has `will-change: transform`,
  // which would otherwise make `fixed` relative to the page column.
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 cursor-pointer p-2 text-2xl leading-none text-white/70 transition-colors hover:text-white"
      >
        ×
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            aria-label="Previous photo"
            className="absolute left-3 z-10 cursor-pointer p-3 text-3xl leading-none text-white/60 transition-colors hover:text-white sm:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            aria-label="Next photo"
            className="absolute right-3 z-10 cursor-pointer p-3 text-3xl leading-none text-white/60 transition-colors hover:text-white sm:right-6"
          >
            ›
          </button>
        </>
      )}

      <figure
        className="flex max-h-full max-w-full flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <LightboxImage key={photo.src} photo={photo} />
        {photo.caption && (
          <figcaption className="text-center text-sm text-white/70">
            {photo.caption}
          </figcaption>
        )}
      </figure>
    </div>,
    document.body
  )
}

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = useCallback(() => setActive(null), [])
  const show = useCallback(
    (next: number) => setActive((next + photos.length) % photos.length),
    []
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') show(active + 1)
      else if (e.key === 'ArrowLeft') show(active - 1)
    }
    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      getLenis()?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close, show])

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">Gallery</h1>

      {photos.length === 0 ? (
        <p className="text-muted">No photos yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo, i) => (
            <Thumb key={photo.name} photo={photo} onOpen={() => setActive(i)} />
          ))}
        </div>
      )}

      <MiddleOut />

      {active !== null && (
        <Lightbox
          photo={photos[active]}
          count={photos.length}
          onClose={close}
          onPrev={() => show(active - 1)}
          onNext={() => show(active + 1)}
        />
      )}
    </div>
  )
}

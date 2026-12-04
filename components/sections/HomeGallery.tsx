'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'

interface Photo {
  src: string
  alt: string
  label: string
}

export default function HomeGallery({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)

  // Native <dialog> gives us Esc-to-close, focus trapping, and a backdrop
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (index !== null && !dialog.open) dialog.showModal()
    if (index === null && dialog.open) dialog.close()
  }, [index])

  const step = (dir: 1 | -1) =>
    setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length))

  const current = index !== null ? photos[index] : null

  return (
    <>
      <div className="grid md:grid-cols-3 gap-6">
        {photos.map((photo, i) => (
          <AnimatedSection key={photo.src} delay={i * 0.05}>
            <figure className="group">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="relative block w-full h-56 lg:h-64 rounded-xl overflow-hidden shadow-sm cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500 focus-visible:ring-offset-2"
                aria-label={`View larger photo: ${photo.label}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover motion-safe:group-hover:scale-105 transition-transform duration-300 ease-out"
                />
              </button>
              <figcaption className="mt-3 text-center font-heading font-semibold text-forest-900">
                {photo.label}
              </figcaption>
            </figure>
          </AnimatedSection>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          // Click on the backdrop (the dialog element itself) closes it
          if (e.target === e.currentTarget) setIndex(null)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        aria-label={current ? current.label : 'Photo viewer'}
        className="p-0 bg-transparent max-w-5xl w-[calc(100%-2rem)] backdrop:bg-forest-900/85"
      >
        {current && (
          <figure className="relative">
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-forest-900">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
              <span className="font-heading text-lg font-semibold">{current.label}</span>
              <span className="text-sm text-white/70">
                {index! + 1} / {photos.length}
              </span>
            </figcaption>

            <button
              type="button"
              onClick={() => setIndex(null)}
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 text-forest-900 flex items-center justify-center hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500"
              aria-label="Close photo viewer"
              autoFocus
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => step(dir as 1 | -1)}
                className={`absolute top-[calc(50%-2rem)] ${dir === -1 ? 'left-3' : 'right-3'} w-10 h-10 rounded-full bg-white/90 text-forest-900 flex items-center justify-center hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500`}
                aria-label={dir === -1 ? 'Previous photo' : 'Next photo'}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={dir === -1 ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
                </svg>
              </button>
            ))}
          </figure>
        )}
      </dialog>
    </>
  )
}

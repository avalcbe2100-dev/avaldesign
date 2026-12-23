'use client'

import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { HeirloomStoryFrame } from '@/components/heirloom-story-frame'
import { HEIRLOOM_SLIDES, type StoryCategoryId, type StoryChapter, type StoryPhoto } from '@/lib/story-chapters'
import { getWhatsAppBookingUrl } from '@/lib/studio-info'

type StoryFilter = 'all' | StoryCategoryId

type FlattenedPhoto = StoryPhoto & {
  chapterNumber: string
  category: string
  headline: string
}

export function StoryShowcase({ chapters }: { chapters: StoryChapter[] }) {
  const [activeFilter, setActiveFilter] = useState<StoryFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const visibleChapters = useMemo(
    () => (activeFilter === 'all' ? chapters : chapters.filter((chapter) => chapter.id === activeFilter)),
    [activeFilter, chapters]
  )

  const visiblePhotos = useMemo<FlattenedPhoto[]>(
    () =>
      visibleChapters.flatMap((chapter) =>
        chapter.photos.map((photo) => ({
          ...photo,
          chapterNumber: chapter.chapterNumber,
          category: chapter.category,
          headline: chapter.headline,
        }))
      ),
    [visibleChapters]
  )

  const allPhotos = useMemo<FlattenedPhoto[]>(
    () =>
      chapters.flatMap((chapter) =>
        chapter.photos.map((photo) => ({
          ...photo,
          chapterNumber: chapter.chapterNumber,
          category: chapter.category,
          headline: chapter.headline,
        }))
      ),
    [chapters]
  )

  const activePhoto = useMemo(
    () => (selectedId ? allPhotos.find((photo) => photo.id === selectedId) ?? null : null),
    [allPhotos, selectedId]
  )

  const activeIndex = useMemo(
    () => (selectedId ? visiblePhotos.findIndex((photo) => photo.id === selectedId) : -1),
    [selectedId, visiblePhotos]
  )

  const openPhoto = useCallback((photoId: string) => {
    setSelectedId(photoId)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
  }, [])

  const stepPhoto = useCallback(
    (delta: number) => {
      const list = activeIndex >= 0 ? visiblePhotos : allPhotos
      if (!activePhoto || list.length === 0) return
      const idx = list.findIndex((photo) => photo.id === activePhoto.id)
      const next = (idx + delta + list.length) % list.length
      setSelectedId(list[next].id)
    },
    [activeIndex, activePhoto, allPhotos, visiblePhotos]
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      setSelectedId(null)
    }

    dialog.addEventListener('close', handleClose)

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', handleClose)
    }

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = dialog.open && isOutside(event)
    }
    const onPointerUp = (event: PointerEvent) => {
      if (dialog.open && pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  useEffect(() => {
    if (!activePhoto) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepPhoto(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepPhoto(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePhoto, stepPhoto])

  const totalCount = chapters.reduce((sum, chapter) => sum + chapter.photos.length, 0)

  return (
    <>
      <section className="story-hero" aria-labelledby="story-page-title">
        <div className="story-hero-copy">
          <p className="eyebrow eyebrow-light">
            <span /> AVAL DESIGNS · HEIRLOOM &amp; THREE CHAPTERS <span />
          </p>
          <h1 id="story-page-title">Story</h1>
          <p className="story-hero-lead">
            <strong>Aval Designs</strong>
            <br />
            A space for thoughtfully designed outfits and exceptional craftsmanship. Specialising in bespoke bridal blouses, traditional ensembles, contemporary Indo-Western wear, intricate embroidery designs and customised kidswear. Every piece is tailored with creativity, attention to detail and a focus on bringing your vision to life.
          </p>

          <div className="story-filter-bar" role="group" aria-label="Filter story categories">
            <button
              type="button"
              className={activeFilter === 'all' ? 'filter-chip story-chip active' : 'filter-chip story-chip'}
              aria-pressed={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
            >
              <span>All Stories</span>
              <small>{totalCount}</small>
            </button>
            {chapters.map((chapter) => (
              <button
                type="button"
                key={chapter.id}
                className={activeFilter === chapter.id ? 'filter-chip story-chip active' : 'filter-chip story-chip'}
                aria-pressed={activeFilter === chapter.id}
                onClick={() => setActiveFilter(chapter.id)}
              >
                <span>{chapter.category}</span>
                <small>{chapter.photos.length}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="story-hero-mosaic" aria-hidden="true">
          {chapters.map((chapter, idx) => (
            <div key={chapter.id} className="story-mosaic-tile">
              <img
                src={chapter.photos[0].image}
                alt={`${chapter.category} preview — ${chapter.photos[0].title}`}
                width={chapter.photos[0].width}
                height={chapter.photos[0].height}
                fetchPriority={idx === 0 ? 'high' : undefined}
              />
              <span>{chapter.category}</span>
            </div>
          ))}
        </div>
      </section>

      <HeirloomStoryFrame slides={HEIRLOOM_SLIDES} />

      <div className="story-chapters">
        {visibleChapters.map((chapter, chapterIndex) => (
          <section key={chapter.id} id={chapter.id} className="story-chapter" aria-labelledby={`chapter-${chapter.id}`}>
            <div className="story-chapter-header">
              <div>
                <p className="eyebrow">
                  <span /> {chapter.chapterNumber} · {chapter.category.toUpperCase()} <span />
                </p>
                <h2 id={`chapter-${chapter.id}`}>{chapter.headline}</h2>
              </div>
              <p className="story-chapter-narrative">{chapter.narrative}</p>
            </div>

            <div className="story-grid">
              {chapter.photos.map((photo, photoIndex) => (
                <article key={photo.id} className="story-card">
                  <button
                    type="button"
                    className="story-card-trigger"
                    onClick={() => openPhoto(photo.id)}
                    aria-label={`Open story: ${photo.title} in ${chapter.category}`}
                  >
                    <img
                      src={photo.image}
                      alt={`${photo.title} — ${photo.caption}`}
                      width={photo.width}
                      height={photo.height}
                      loading={chapterIndex === 0 && photoIndex < 2 ? undefined : 'lazy'}
                    />
                    <div className="story-card-body">
                      <span className="story-card-tag">{chapter.category}</span>
                      <h3>{photo.title}</h3>
                      <p>{photo.caption}</p>
                      <span className="story-card-cta">
                        <span>Read story</span>
                        <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="consultation-cta">
        <p>Inspired by a story from our studio? Let&apos;s design one for your family.</p>
        <a
          className="button button-gold"
          href={getWhatsAppBookingUrl('Hi Aval Designs, I loved the collections on your Story page and would like to book a consultation.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book Appointment on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </section>

      <dialog
        ref={dialogRef}
        className="reel-dialog story-dialog"
        aria-labelledby="story-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activePhoto && (
          <div className="reel-dialog-shell">
            <button
              type="button"
              className="reel-dialog-close"
              onClick={closeDialog}
              aria-label="Close story view"
              autoFocus
            >
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="story-dialog-media">
              <img
                src={activePhoto.image}
                alt={`${activePhoto.title} — ${activePhoto.caption}`}
                width={activePhoto.width}
                height={activePhoto.height}
              />
            </div>

            <div className="reel-dialog-info">
              <div className="reel-dialog-top">
                <span className="reel-group-pill is-customer">
                  {activePhoto.chapterNumber} · {activePhoto.category}
                </span>
                <span className="reel-dialog-counter">
                  Photo {(activeIndex >= 0 ? activeIndex : allPhotos.findIndex((p) => p.id === activePhoto.id)) + 1} of{' '}
                  {activeIndex >= 0 ? visiblePhotos.length : allPhotos.length}
                </span>
              </div>

              <h1 id="story-dialog-title">{activePhoto.title}</h1>
              <p className="reel-dialog-summary">{activePhoto.storyText}</p>

              <div className="reel-dialog-details">
                <p className="reel-dialog-subhead">{activePhoto.headline}</p>
                <p className="story-dialog-caption">{activePhoto.caption}</p>
              </div>

              <div className="reel-dialog-actions">
                <a
                  href={getWhatsAppBookingUrl(
                    `Hi Aval Designs, I would like to enquire about "${activePhoto.title}" from the ${activePhoto.category} story.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-dark"
                >
                  Book Similar Design <span aria-hidden="true">↗</span>
                </a>
                <div className="reel-dialog-nav">
                  <button
                    type="button"
                    className="reel-nav-button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous story photo"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="reel-nav-button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next story photo"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

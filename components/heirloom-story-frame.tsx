'use client'

import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { HeirloomSlide } from '@/lib/story-chapters'
import { getWhatsAppBookingUrl } from '@/lib/studio-info'

export function HeirloomStoryFrame({ slides }: { slides: HeirloomSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)

  const total = slides.length
  const current = slides[activeIndex] ?? slides[0]

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return
      setActiveIndex((index + total) % total)
    },
    [total]
  )

  const step = useCallback((delta: number) => goTo(activeIndex + delta), [activeIndex, goTo])

  const openLightbox = useCallback(() => {
    setIsLightboxOpen(true)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      setIsLightboxOpen(false)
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
    if (!isLightboxOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isLightboxOpen, step])

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) > 40) {
      step(delta < 0 ? 1 : -1)
    }
  }

  if (!current) return null

  const prevSlide = slides[(activeIndex - 1 + total) % total]
  const nextSlide = slides[(activeIndex + 1) % total]

  return (
    <section
      className="heirloom-frame"
      aria-labelledby="heirloom-story-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          step(1)
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault()
          step(-1)
        }
      }}
    >
      <div className="heirloom-copy">
        <p className="eyebrow">
          <span /> AVAL DESIGNS · HEIRLOOM REDESIGN <span />
        </p>
        <h2 id="heirloom-story-title">Amma&apos;s Saree. Her Lehenga.</h2>
        <p className="heirloom-lead">
          A mother&apos;s 33-year-old pre-wedding Banaras Pattu, thoughtfully redesigned into her daughter&apos;s engagement-day lehenga—preserving every memory in new craft.
        </p>

        <div className="heirloom-active-meta" aria-live="polite">
          <span className="heirloom-step-pill">
            Slide {current.slideNumber} of {String(total).padStart(2, '0')} · {current.label}
          </span>
          <h3>{current.title}</h3>
          <p>{current.caption}</p>
        </div>

        <div className="heirloom-controls">
          <div className="heirloom-nav-buttons">
            <button
              type="button"
              className="heirloom-nav-btn"
              onClick={() => step(-1)}
              aria-label="Previous heirloom slide"
            >
              <ChevronLeft size={17} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="heirloom-nav-btn"
              onClick={() => step(1)}
              aria-label="Next heirloom slide"
            >
              <ChevronRight size={17} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>

          <div className="heirloom-dots" role="tablist" aria-label="Choose heirloom slide">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${slide.slideNumber}: ${slide.label}`}
                className={idx === activeIndex ? 'heirloom-dot active' : 'heirloom-dot'}
                onClick={() => goTo(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="heirloom-expand-link"
            onClick={openLightbox}
            aria-label={`Expand slide ${current.slideNumber}: ${current.title}`}
          >
            <Maximize2 size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>View slide</span>
          </button>
        </div>

        <div className="heirloom-thumbs" aria-label="Slide thumbnails">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={idx === activeIndex ? 'heirloom-thumb active' : 'heirloom-thumb'}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${slide.slideNumber}: ${slide.label}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
            >
              <img
                src={slide.image}
                alt={`Slide ${slide.slideNumber} thumbnail: ${slide.alt}`}
                width={slide.width}
                height={slide.height}
                loading="lazy"
              />
              <span>{slide.slideNumber}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="heirloom-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className="heirloom-peek heirloom-peek-prev"
          onClick={() => step(-1)}
          aria-label={`Previous slide: ${prevSlide.title}`}
        >
          <img
            src={prevSlide.image}
            alt={`Previous slide preview: ${prevSlide.alt}`}
            width={prevSlide.width}
            height={prevSlide.height}
          />
        </button>

        <div className="heirloom-main-wrap">
          <button
            type="button"
            className="heirloom-stage-arrow heirloom-stage-arrow-prev"
            onClick={() => step(-1)}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} strokeWidth={1.9} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="heirloom-main-slide"
            onClick={openLightbox}
            aria-label={`Open full view of slide ${current.slideNumber}: ${current.title}`}
          >
            <img
              key={current.id}
              src={current.image}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="heirloom-main-img"
            />
            <span className="heirloom-slide-badge">
              {current.slideNumber} / {String(total).padStart(2, '0')}
            </span>
          </button>

          <button
            type="button"
            className="heirloom-stage-arrow heirloom-stage-arrow-next"
            onClick={() => step(1)}
            aria-label="Next slide"
          >
            <ChevronRight size={20} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="heirloom-peek heirloom-peek-next"
          onClick={() => step(1)}
          aria-label={`Next slide: ${nextSlide.title}`}
        >
          <img
            src={nextSlide.image}
            alt={`Next slide preview: ${nextSlide.alt}`}
            width={nextSlide.width}
            height={nextSlide.height}
          />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="reel-dialog story-dialog heirloom-dialog"
        aria-labelledby="heirloom-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {isLightboxOpen && (
          <div className="reel-dialog-shell">
            <button
              type="button"
              className="reel-dialog-close"
              onClick={closeLightbox}
              aria-label="Close heirloom slide view"
              autoFocus
            >
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="story-dialog-media heirloom-dialog-media">
              <img
                src={current.image}
                alt={current.alt}
                width={current.width}
                height={current.height}
              />
            </div>

            <div className="reel-dialog-info">
              <div className="reel-dialog-top">
                <span className="reel-group-pill is-customer">
                  Heirloom Redesign · {current.label}
                </span>
                <span className="reel-dialog-counter">
                  Slide {current.slideNumber} of {String(total).padStart(2, '0')}
                </span>
              </div>

              <h1 id="heirloom-dialog-title">{current.title}</h1>
              <p className="reel-dialog-summary">{current.caption}</p>

              <div className="reel-dialog-details">
                <p className="reel-dialog-subhead">Amma&apos;s Saree · Her Lehenga</p>
                <p className="story-dialog-caption">
                  Have a cherished silk saree you&apos;d like to redesign for an engagement or wedding? Bring it to our Coimbatore studio for a personal consultation.
                </p>
              </div>

              <div className="reel-dialog-actions">
                <a
                  href={getWhatsAppBookingUrl(
                    "Hi Aval Designs, I saw Amma's Saree heirloom redesign story and would love to redesign a family saree."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-dark"
                >
                  Redesign a Saree <span aria-hidden="true">↗</span>
                </a>
                <div className="reel-dialog-nav">
                  <button
                    type="button"
                    className="reel-nav-button"
                    onClick={() => step(-1)}
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="reel-nav-button"
                    onClick={() => step(1)}
                    aria-label="Next slide"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

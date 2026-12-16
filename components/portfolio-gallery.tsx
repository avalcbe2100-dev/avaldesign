'use client'

import { ArrowRight, ChevronLeft, ChevronRight, Play, Sparkles, Users, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InstagramIcon } from '@/components/instagram-icon'
import type { PortfolioVideoItem } from '@/lib/portfolio-videos'
import { STUDIO_INFO, getWhatsAppBookingUrl } from '@/lib/studio-info'

type FilterOption = 'All Showcase' | 'Our Work' | 'Customers' | 'Bridal' | 'Blouse Stitching' | 'Occasion Wear'

const FILTER_OPTIONS: { label: string; value: FilterOption }[] = [
  { label: 'All Showcase', value: 'All Showcase' },
  { label: 'Our Work', value: 'Our Work' },
  { label: 'Happy Customers', value: 'Customers' },
  { label: 'Bridal', value: 'Bridal' },
  { label: 'Blouse Stitching', value: 'Blouse Stitching' },
  { label: 'Occasion Wear', value: 'Occasion Wear' },
]

function ReelCard({
  item,
  prefersReducedMotion,
  onSelect,
}: {
  item: PortfolioVideoItem
  prefersReducedMotion: boolean
  onSelect: (item: PortfolioVideoItem) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPreviewing, setIsPreviewing] = useState(false)

  const startPreview = () => {
    if (prefersReducedMotion) return
    const video = videoRef.current
    if (!video) return
    video.play().then(() => setIsPreviewing(true)).catch(() => {})
  }

  const stopPreview = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    setIsPreviewing(false)
  }

  return (
    <article className="reel-card">
      <button
        type="button"
        className="reel-card-trigger"
        onClick={() => onSelect(item)}
        onMouseEnter={startPreview}
        onMouseLeave={stopPreview}
        onFocus={startPreview}
        onBlur={stopPreview}
        aria-label={`Play reel: ${item.title} (${item.showcase}, ${item.category}, ${item.duration})`}
      >
        <div className="reel-media-frame">
          <video
            ref={videoRef}
            width={item.width}
            height={item.height}
            poster={item.posterSrc}
            preload="none"
            muted
            loop
            playsInline
            aria-hidden="true"
            {...({ loading: 'lazy' } as Record<string, string>)}
          >
            <source src={item.videoSrc} type="video/mp4" />
          </video>

          <div className="reel-media-scrim" aria-hidden="true" />

          <div className="reel-media-badges">
            <span className={`reel-group-pill ${item.showcase === 'Our Work' ? 'is-work' : 'is-customer'}`}>
              {item.showcase === 'Our Work' ? (
                <Sparkles size={11} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Users size={11} strokeWidth={1.8} aria-hidden="true" />
              )}
              <span>{item.showcase === 'Our Work' ? 'Our Work' : 'Customer'}</span>
            </span>
            <span className="reel-duration-pill">{item.duration}</span>
          </div>

          <span className={`reel-play-orb${isPreviewing ? ' is-playing' : ''}`} aria-hidden="true">
            <Play size={18} fill="currentColor" strokeWidth={1.5} />
          </span>
        </div>

        <div className="reel-card-body">
          <p className="reel-card-category">{item.category}</p>
          <h3 className="reel-card-title">{item.title}</h3>
          <p className="reel-card-summary">{item.summary}</p>
          <span className="reel-card-cta">
            <span>Watch reel</span>
            <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
          </span>
        </div>
      </button>
    </article>
  )
}

export function PortfolioGallery({ items }: { items: PortfolioVideoItem[] }) {
  const [filter, setFilter] = useState<FilterOption>('All Showcase')
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const heroPrimaryVideoRef = useRef<HTMLVideoElement>(null)
  const heroSecondaryVideoRef = useRef<HTMLVideoElement>(null)

  const featuredItems = useMemo(() => {
    const picks = items.filter((item) => item.featured)
    return picks.length >= 2 ? picks.slice(0, 2) : items.slice(0, 2)
  }, [items])

  const shown = useMemo(() => {
    if (filter === 'All Showcase') return items
    if (filter === 'Our Work' || filter === 'Customers') {
      return items.filter((item) => item.showcase === filter)
    }
    return items.filter((item) => item.category === filter)
  }, [filter, items])

  const activeIndex = useMemo(
    () => (activeSlug ? shown.findIndex((item) => item.slug === activeSlug) : -1),
    [activeSlug, shown]
  )

  const activeItem = useMemo(() => {
    if (!activeSlug) return null
    return items.find((item) => item.slug === activeSlug) ?? null
  }, [activeSlug, items])

  // Sync prefers-reduced-motion for autoplaying hero previews and lightbox video
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = (matches: boolean) => {
      setPrefersReducedMotion(matches)
      for (const vid of [heroPrimaryVideoRef.current, heroSecondaryVideoRef.current]) {
        if (!vid) continue
        if (matches) {
          vid.removeAttribute('autoplay')
          vid.pause()
        } else {
          vid.play().catch(() => {})
        }
      }
    }

    syncMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => syncMotion(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const openReel = useCallback((item: PortfolioVideoItem) => {
    setActiveSlug(item.slug)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  const closeReel = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
  }, [])

  const stepReel = useCallback(
    (delta: number) => {
      const list = activeIndex >= 0 ? shown : items
      if (list.length === 0 || !activeItem) return
      const currentIdx = list.findIndex((item) => item.slug === activeItem.slug)
      const nextIdx = (currentIdx + delta + list.length) % list.length
      setActiveSlug(list[nextIdx].slug)
    },
    [activeIndex, activeItem, items, shown]
  )

  // Safari fallback for <dialog closedby="any"> using pointerdown/pointerup outside dialog bounds
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      setActiveSlug(null)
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

  // Keyboard Prev/Next navigation inside open lightbox (preserving native <video> Left/Right scrubbing)
  useEffect(() => {
    if (!activeItem) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'VIDEO') return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepReel(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepReel(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeItem, stepReel])

  const workCount = items.filter((item) => item.showcase === 'Our Work').length
  const customerCount = items.filter((item) => item.showcase === 'Customers').length

  return (
    <>
      <section className="portfolio-hero" aria-labelledby="portfolio-heading">
        <div className="portfolio-hero-copy">
          <p className="eyebrow eyebrow-light">
            <span /> OUR WORK &amp; CUSTOMERS <span />
          </p>
          <h1 id="portfolio-heading">
            Crafted in Silk,
            <br />
            Worn with Joy
          </h1>
          <p className="portfolio-hero-lead">
            Step inside the Aval Designs studio through real client fittings, hand-worked bridal blouses, and bespoke occasion silhouettes tailored in Coimbatore.
          </p>

          <div className="portfolio-hero-metrics" aria-label="Portfolio highlights">
            <div>
              <strong>{items.length}</strong>
              <span>Studio Reels</span>
            </div>
            <div>
              <strong>{workCount}</strong>
              <span>Craft Details</span>
            </div>
            <div>
              <strong>{customerCount}</strong>
              <span>Client Stories</span>
            </div>
          </div>

          <div className="portfolio-hero-actions">
            <a href="#video-showcase" className="button button-gold">
              Watch Showcase <span aria-hidden="true">↓</span>
            </a>
            <a
              href={getWhatsAppBookingUrl('Hi Aval Designs, I would like to book a fitting.')}
              target="_blank"
              rel="noopener noreferrer"
              className="button portfolio-hero-outline"
            >
              Book a Fitting <span aria-hidden="true">↗</span>
            </a>
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button portfolio-hero-ig"
              aria-label="Watch more Aval Designs reels on Instagram"
            >
              <InstagramIcon size={16} />
              <span>Instagram Reels</span>
            </a>
          </div>
        </div>

        <div className="portfolio-hero-stage" aria-label="Featured studio reels">
          {featuredItems[0] && (
            <button
              type="button"
              className="hero-reel-card hero-reel-primary"
              onClick={() => openReel(featuredItems[0])}
              aria-label={`Play featured work reel: ${featuredItems[0].title}`}
            >
              <video
                ref={heroPrimaryVideoRef}
                width={featuredItems[0].width}
                height={featuredItems[0].height}
                poster={featuredItems[0].posterSrc}
                preload="metadata"
                autoPlay={!prefersReducedMotion}
                muted
                loop
                playsInline
                aria-hidden="true"
              >
                <source src={featuredItems[0].videoSrc} type="video/mp4" />
              </video>
              <div className="hero-reel-overlay" aria-hidden="true" />
              <div className="hero-reel-meta">
                <span className="hero-reel-tag">Our Work · {featuredItems[0].category}</span>
                <strong>{featuredItems[0].title}</strong>
              </div>
              <span className="hero-reel-play" aria-hidden="true">
                <Play size={16} fill="currentColor" strokeWidth={1.5} />
              </span>
            </button>
          )}

          {featuredItems[1] && (
            <button
              type="button"
              className="hero-reel-card hero-reel-secondary"
              onClick={() => openReel(featuredItems[1])}
              aria-label={`Play featured customer reel: ${featuredItems[1].title}`}
            >
              <video
                ref={heroSecondaryVideoRef}
                width={featuredItems[1].width}
                height={featuredItems[1].height}
                poster={featuredItems[1].posterSrc}
                preload="metadata"
                autoPlay={!prefersReducedMotion}
                muted
                loop
                playsInline
                aria-hidden="true"
              >
                <source src={featuredItems[1].videoSrc} type="video/mp4" />
              </video>
              <div className="hero-reel-overlay" aria-hidden="true" />
              <div className="hero-reel-meta">
                <span className="hero-reel-tag">Customer Look · {featuredItems[1].category}</span>
                <strong>{featuredItems[1].title}</strong>
              </div>
              <span className="hero-reel-play" aria-hidden="true">
                <Play size={16} fill="currentColor" strokeWidth={1.5} />
              </span>
            </button>
          )}
        </div>
      </section>

      <section id="video-showcase" className="showcase-section" aria-labelledby="showcase-heading">
        <div className="showcase-header">
          <div>
            <p className="eyebrow">
              <span /> VIDEO LOOKBOOK <span />
            </p>
            <h2 id="showcase-heading">Signature Creations &amp; Happy Clients</h2>
          </div>
          <p className="showcase-count">
            Showing <strong>{shown.length}</strong> of {items.length} reels · Hover to preview or select to watch
          </p>
        </div>

        <div className="portfolio-controls" role="group" aria-label="Filter video showcase">
          {FILTER_OPTIONS.map((option) => {
            const count =
              option.value === 'All Showcase'
                ? items.length
                : option.value === 'Our Work' || option.value === 'Customers'
                  ? items.filter((i) => i.showcase === option.value).length
                  : items.filter((i) => i.category === option.value).length
            const isActive = filter === option.value
            return (
              <button
                type="button"
                key={option.value}
                className={isActive ? 'filter-chip active' : 'filter-chip'}
                aria-pressed={isActive}
                onClick={() => setFilter(option.value)}
              >
                <span>{option.label}</span>
                <small>{count}</small>
              </button>
            )
          })}
        </div>

        <div className="reel-grid">
          {shown.map((item) => (
            <ReelCard
              key={item.slug}
              item={item}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={openReel}
            />
          ))}
        </div>

        {shown.length === 0 && <p className="empty-gallery">No showcase reels in this category yet.</p>}
      </section>

      <section className="portfolio-pillars" aria-label="Workmanship and client experience">
        <div className="pillar-card pillar-work">
          <p className="eyebrow">
            <span /> OUR WORK
          </p>
          <h2>Precision Embroidery &amp; Tailored Silhouettes</h2>
          <p>
            From peacock zardozi and geometric back cutwork to structured one-shoulder bodices, every seam and motif is finished in-house for lasting comfort.
          </p>
        </div>
        <div className="pillar-card pillar-customers">
          <p className="eyebrow">
            <span /> OUR CUSTOMERS
          </p>
          <h2>Styled for Life&apos;s Celebrations</h2>
          <p>
            Every reel features real Aval Designs clients wearing their custom bridal, half-saree, and reception outfits across weddings and family milestones.
          </p>
        </div>
      </section>

      <section className="consultation-cta">
        <p>Love a look from our reel showcase? Let&apos;s tailor one for you.</p>
        <a
          className="button button-gold"
          href={getWhatsAppBookingUrl('Hi Aval Designs, I loved a look from your portfolio and would like to book a consultation.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a Consultation <span aria-hidden="true">↗</span>
        </a>
      </section>

      <dialog
        ref={dialogRef}
        className="reel-dialog"
        aria-labelledby="reel-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activeItem && (
          <div className="reel-dialog-shell">
            <button
              type="button"
              className="reel-dialog-close"
              onClick={closeReel}
              aria-label="Close video showcase"
              autoFocus
            >
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="reel-dialog-player">
              <video
                key={activeItem.slug}
                controls
                autoPlay={!prefersReducedMotion}
                loop
                muted
                playsInline
                width={activeItem.width}
                height={activeItem.height}
                poster={activeItem.posterSrc}
                aria-label={`${activeItem.title} video showcase`}
              >
                <source src={activeItem.videoSrc} type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            <div className="reel-dialog-info">
              <div className="reel-dialog-top">
                <span className={`reel-group-pill ${activeItem.showcase === 'Our Work' ? 'is-work' : 'is-customer'}`}>
                  {activeItem.showcase === 'Our Work' ? 'Our Work' : 'Happy Customer'} · {activeItem.category}
                </span>
                <span className="reel-dialog-counter">
                  Reel {(activeIndex >= 0 ? activeIndex : items.findIndex((i) => i.slug === activeItem.slug)) + 1} of{' '}
                  {activeIndex >= 0 ? shown.length : items.length}
                </span>
              </div>

              <h1 id="reel-dialog-title">{activeItem.title}</h1>
              <p className="reel-dialog-summary">{activeItem.summary}</p>

              <div className="reel-dialog-details">
                <p className="reel-dialog-subhead">Craft &amp; Styling Highlights</p>
                <ul>
                  {activeItem.craftDetails.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>

              <div className="reel-dialog-actions">
                <a
                  href={getWhatsAppBookingUrl(
                    `Hi Aval Designs, I would like to book a similar design to "${activeItem.title}" (${activeItem.category}).`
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
                    onClick={() => stepReel(-1)}
                    aria-label="Previous reel"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="reel-nav-button"
                    onClick={() => stepReel(1)}
                    aria-label="Next reel"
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

'use client'

import { useEffect, useRef, useState } from 'react'
import { VAGARO_WIDGET_SRC, VAGARO_BOOKING_PAGE, PHONE } from '@/lib/services'

type Status = 'idle' | 'loading' | 'ready' | 'failed'

// How long to wait for Vagaro's iframe before offering the direct link.
const LOAD_TIMEOUT_MS = 15000

/**
 * Embeds Vagaro's "In Website" booking widget.
 *
 * Vagaro's loader script is ~135 KB plus an iframe, so it is only injected
 * once the widget area is about to scroll into view. Space is reserved up
 * front so the page doesn't jump when the calendar appears.
 */
export default function VagaroWidget() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const mountRef = useRef<HTMLDivElement>(null)
  const injected = useRef(false)
  const [inView, setInView] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  // Start loading when the widget is within ~600px of the viewport.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || injected.current || !mountRef.current) return
    injected.current = true
    const mount = mountRef.current
    setStatus('loading')

    // Vagaro's loader appends a viewport meta tag that disables pinch-zoom.
    // Strip it so the page stays zoomable (accessibility).
    const stripViewportLock = () => {
      document.head
        .querySelectorAll('meta[name="viewport"]')
        .forEach((m) => {
          if (/user-scalable\s*=\s*no/i.test(m.getAttribute('content') ?? '')) m.remove()
        })
    }
    const headObserver = new MutationObserver(stripViewportLock)
    headObserver.observe(document.head, { childList: true })
    window.setTimeout(() => headObserver.disconnect(), 60000)

    // Mark ready once the booking iframe has loaded.
    let iframeHooked = false
    const markReady = () => setStatus('ready')
    const bodyObserver = new MutationObserver(() => {
      const iframe = mount.querySelector('iframe')
      if (iframe && !iframeHooked) {
        iframeHooked = true
        bodyObserver.disconnect()
        iframe.title = 'Book an appointment with Kao Thai Wellness'
        // An iframe without src fires load for about:blank — wait for Vagaro's page.
        iframe.addEventListener('load', () => {
          if (iframe.getAttribute('src')) markReady()
        })
      }
    })
    bodyObserver.observe(mount, { childList: true, subtree: true })

    // Observers/timers below disconnect themselves rather than in an effect
    // cleanup: the script can only run once, so the effect must not be undone
    // (e.g. by React Strict Mode's mount → unmount → mount in development).
    window.setTimeout(() => {
      setStatus((s) => (s === 'ready' ? s : 'failed'))
    }, LOAD_TIMEOUT_MS)

    // The loader locates its `.vagaro > script` tag and inserts the widget
    // next to it, so recreate Vagaro's markup and let the script run.
    const anchor = document.createElement('div')
    anchor.className = 'vagaro'
    const script = document.createElement('script')
    script.src = VAGARO_WIDGET_SRC
    script.async = true
    script.onerror = () => setStatus('failed')
    anchor.appendChild(script)
    mount.appendChild(anchor)
  }, [inView])

  return (
    <div ref={sectionRef} className="max-w-4xl mx-auto">
      <div className="relative bg-white border border-sand-200 min-h-[880px]">
        {status !== 'ready' && status !== 'failed' && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-sand-500"
            role="status"
            aria-live="polite"
          >
            <span
              className="h-8 w-8 rounded-full border-2 border-sand-200 border-t-forest-600 animate-spin"
              aria-hidden="true"
            />
            <p className="text-sm">Loading available times…</p>
          </div>
        )}

        {status === 'failed' && (
          <div className="absolute inset-x-0 top-0 p-8 text-center bg-white z-10 border-b border-sand-200">
            <p className="text-sand-700 text-sm mb-5">
              The booking calendar is taking longer than usual to load.
            </p>
            <a
              href={VAGARO_BOOKING_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-3 px-8"
            >
              Open booking in a new tab
            </a>
            <p className="text-sand-500 text-xs mt-4">
              Or call / text{' '}
              <a href={`tel:${PHONE}`} className="text-forest-600 hover:text-forest-700">
                {PHONE}
              </a>
            </p>
          </div>
        )}

        <div ref={mountRef} className="vagaro-mount" />
      </div>

      <noscript>
        <p className="text-center text-sm text-sand-600 mt-6">
          Online booking needs JavaScript.{' '}
          <a href={VAGARO_BOOKING_PAGE} className="text-forest-600 underline underline-offset-4">
            Book on Vagaro
          </a>{' '}
          or call {PHONE}.
        </p>
      </noscript>
    </div>
  )
}

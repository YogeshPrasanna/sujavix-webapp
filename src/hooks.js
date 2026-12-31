import { useEffect, useLayoutEffect, useState, useRef } from 'react'
import { useLocation } from 'react-router'
import { pages, siteConfig } from './data/siteConfig'

export function useDocumentMeta() {
  const pathname = useLocation().pathname.toLowerCase().replace(/\/+$/, '') || '/'
  useLayoutEffect(() => {
    const [, title, description] = pages[pathname] ?? ['', 'Page not found', siteConfig.promise]
    document.title = title + ' | ' + siteConfig.name
    document.querySelector('meta[name="description"]').content = description
    window.scrollTo(0, 0)
  }, [pathname])
}
export function useQuery(query) {
  const [matches, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => set(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}
export const useReduced = () => useQuery('(prefers-reduced-motion: reduce)')

export function useVisible(ref, margin = '0px') {
  const [visible, set] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const node = ref.current
    const band = () => '-' + Math.floor(window.innerHeight * 0.4) + 'px 0px'
    function watch() {
      const io = new IntersectionObserver(([entry]) => set(entry.isIntersecting), {
        rootMargin: margin === 'center' ? band() : margin,
      })
      io.observe(node)
      return io
    }
    let observer = watch()
    function resize() {
      observer.disconnect()
      observer = watch()
    }
    window.addEventListener('resize', resize)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [ref, margin])
  return visible
}

// One playback owner across hero, documentary, mosaic and native controls.
const candidates = new Map()
let playing = null
function reconcile() {
  let next = null,
    score = 0
  if (!document.hidden)
    for (const [el, item] of candidates) {
      const weight = item.visible && item.priority ? item.priority + item.ratio : 0
      if (weight > score) {
        next = el
        score = weight
      }
    }
  if (playing === next) return
  playing?.pause()
  playing = next
  next?.play().catch(() => {}) // Autoplay restrictions leave the matching poster visible.
}
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const item = candidates.get(entry.target)
      if (item) {
        item.visible = entry.isIntersecting
        item.ratio = entry.intersectionRatio
      }
    }
    reconcile()
  },
  { threshold: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1] },
)
document.addEventListener('visibilitychange', reconcile)
export function usePlayback(priority) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    candidates.set(el, { priority: 0, visible: false, ratio: 0 })
    observer.observe(el)
    return () => {
      observer.unobserve(el)
      candidates.delete(el)
      el.pause()
      reconcile()
    }
  }, [])
  useLayoutEffect(() => {
    const item = candidates.get(ref.current)
    if (item) {
      item.priority = priority
      reconcile()
    }
  }, [priority])
  return ref
}

import { useState } from 'react'

const cache = new Set()
const tones = {
  Grey: '#818388',
  Green: '#75806a',
  Brown: '#94634a',
  Red: '#994937',
  Yellow: '#c99f59',
  Black: '#252734',
  White: '#dcd6c8',
  Blue: '#52637b',
  Ivory: '#dad2b8',
  Pink: '#bb8989',
  Beige: '#c1aa84',
}
function texture({ slug, colorFamily }) {
  const seed = Array.from(slug).reduce((n, c) => (31 * n + c.charCodeAt(0)) % 997, 1)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="500">
 <defs><filter id="rock"><feTurbulence baseFrequency=".008 .04" numOctaves="5" seed="${seed}" result="grain"/>
 <feDisplacementMap in="SourceGraphic" in2="grain" scale="115" result="veins"/>
 <feTurbulence baseFrequency=".42" numOctaves="3" seed="${seed}" result="sand"/>
 <feBlend in="sand" in2="veins" mode="multiply"/></filter>
 <linearGradient id="shade" x2="0.8" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-opacity=".3"/></linearGradient></defs>
 <rect width="100%" height="100%" fill="${tones[colorFamily] || '#3c4450'}"/>
 <g opacity=".6" filter="url(#rock)"><rect x="-80" y="-80" width="900" height="680" fill="url(#shade)"/>
 <path d="M-70 ${seed % 250} Q200 210 790 30 M-80 460 Q200 330 810 ${200 + (seed % 230)}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4"/></g></svg>`
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
}
export default function StoneImage({ stone, eager = false }) {
  const { image, name, category } = stone
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(() => cache.has(image))
  const label = name + ' ' + category + ' surface'
  if (!image || failed)
    return (
      <span
        role="img"
        aria-label={label + ' illustration'}
        className="mineral"
        style={{ backgroundImage: texture(stone) }}
      />
    )
  return (
    <img
      className={'stone-image ' + (ready ? 'loaded' : '')}
      loading={eager ? 'eager' : 'lazy'}
      src={image}
      alt={label}
      onLoad={() => {
        cache.add(image)
        setReady(true)
      }}
      onError={() => setFailed(true)}
    />
  )
}

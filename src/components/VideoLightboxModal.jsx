import { useState } from 'react'
import { Play } from 'lucide-react'
import { usePlayback, useReduced } from '../hooks'
import Dialog from './Dialog'

export function Film({ item, ...props }) {
  const [failed, setFailed] = useState(!item.clip)
  if (failed) return <img className="film still" src={item.poster} alt={item.title ?? item.label} />
  return <Player item={item} {...props} onError={() => setFailed(true)} />
}
function Player({ item, priority = 0, hero = false, controls = false, onError }) {
  const reduced = useReduced()
  const ref = usePlayback(controls ? 10 : reduced ? 0 : priority)
  return (
    <video
      className="film"
      src={item.clip}
      poster={item.poster}
      ref={ref}
      muted
      playsInline
      loop
      controls={controls}
      aria-hidden={!controls}
      aria-label={item.title ?? item.label}
      preload={hero && priority ? 'metadata' : 'none'}
      onError={onError}
    />
  )
}
export function Cinema({ items, active, hero = false, paused = false }) {
  return items.map((item, i) => (
    <div key={item.label} className={'scene ' + (active === i ? 'show' : '')}>
      <Film item={item} hero={hero} priority={active === i && !paused ? (hero ? 1 : 3) : 0} />
    </div>
  ))
}
export function PlayMark() {
  return (
    <span className="play">
      <Play size={16} fill="currentColor" />
    </span>
  )
}
export function FootageButton({ item, open }) {
  return (
    <button className="footage" onClick={() => open(item)}>
      <img loading="lazy" src={item.poster} alt="" />
      <PlayMark />
      <span className="micro">{item.title}</span>
    </button>
  )
}
export default function VideoLightboxModal({ item, close }) {
  return (
    <Dialog title={item.title} close={close}>
      <Film controls item={item} />
    </Dialog>
  )
}

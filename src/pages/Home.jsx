import { actions } from '../data/copy'
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Mountain,
  Disc3,
  Sparkles,
  Ship,
  Video,
  Globe2,
  Layers,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'
import { siteConfig as site } from '../data/siteConfig'
import { stages } from '../data/process'
import { categories, products } from '../data/products'
import { certificates } from '../data/certifications'
import { useVisible, useQuery, useReduced } from '../hooks'
import SectionHeading, { Chat, Callout, number } from '../components/SectionHeading'
import ParallaxFrame from '../components/ParallaxFrame'
import VideoLightboxModal, {
  Cinema,
  Film,
  FootageButton,
  PlayMark,
} from '../components/VideoLightboxModal'
import StoneImage from '../components/StoneImage'
import ImageLightboxModal from '../components/ImageLightboxModal'

const chapters = [Mountain, Disc3, Sparkles, Ship]
const pillars = [Mountain, Layers, Video, Globe2]

function Hero({ open, modal }) {
  const ref = useRef()
  const visible = useVisible(ref)
  const reduced = useReduced()
  const [paused, pause] = useState(false)
  const [cycle, set] = useState(0)
  function switchChapter(i) {
    const video = ref.current.querySelectorAll('.scene')[i].querySelector('video')
    if (video?.readyState) video.currentTime = 0
    set(cycle - (cycle % site.hero.length) + site.hero.length + i)
  }
  const index = cycle % site.hero.length
  const item = site.hero[index]
  const stopped = paused || modal || !visible || reduced
  return (
    <section
      className={'hero dark ' + (stopped ? 'stopped' : '')}
      ref={ref}
      aria-label="Stone export chapters"
    >
      <ParallaxFrame className="hero-media">
        <Cinema items={site.hero} hero active={index} paused={stopped} />
      </ParallaxFrame>
      <div className="wrap hero-layout">
        <div className="intro">
          <div key={index} className="enter">
            <div className="eyebrow">{item.eyebrow}</div>
            <h1>
              {item.headline[0]}
              <br />
              <em>{item.headline[1]}</em>
            </h1>
          </div>
          <p className="tagline">{item.subtitle}</p>
          <div className="actions">
            <Link className="btn gold" to="/products">
              {actions.explore} <ArrowRight />
            </Link>
            <Chat />
          </div>
        </div>
        <div className="chapters">
          {site.hero.map(({ label }, i) => {
            const Icon = chapters[i]
            return (
              <button
                className="chapter"
                key={label}
                aria-pressed={i === index}
                onClick={() => switchChapter(i)}
              >
                <Icon strokeWidth={1.25} />
                <span className="chapter-num">{number(i)}</span>
                <span>{label}</span>
                <span className="track">
                  {i === index && (
                    <span
                      key={cycle}
                      className="progress"
                      onAnimationEnd={() => switchChapter((index + 1) % site.hero.length)}
                    />
                  )}
                </span>
              </button>
            )
          })}
          <div className="transport">
            {!reduced && (
              <button
                className="circle"
                aria-label={(paused ? 'Resume' : 'Pause') + ' chapters'}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play fill="currentColor" /> : <Pause fill="currentColor" />}
              </button>
            )}
            <button
              className="watch"
              aria-label={'Watch ' + item.label + ' film'}
              onClick={() => open(stages[index])}
            >
              <PlayMark />
              <span className="micro">{actions.watch}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Documentary({ open }) {
  const wide = useQuery('(min-width:1024px)')
  const [index, set] = useState(0)
  const ref = useRef()
  useEffect(() => {
    if (!wide) return
    function watch() {
      const band = Math.max(0, window.innerHeight / 2 - 25)
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) set(Number(entry.target.dataset.i))
          }),
        { rootMargin: '-' + band + 'px 0px' },
      )
      ref.current.querySelectorAll('article').forEach((el) => io.observe(el))
      return io
    }
    let io = watch()
    function resize() {
      io.disconnect()
      io = watch()
    }
    window.addEventListener('resize', resize)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [wide])
  return (
    <section className="dark doc section">
      <div className="wrap">
        <SectionHeading index="01" section="documentary" />
        <div className="story" ref={ref}>
          {wide && (
            <button
              className="pinned"
              onClick={() => open(stages[index])}
              aria-label={'Watch ' + stages[index].label}
            >
              <Cinema items={stages} active={index} />
              <PlayMark />
              <span className="badge micro">Chapter {number(index)}</span>
            </button>
          )}
          <div>
            {stages.map((step, i) => (
              <article data-i={i} key={step.title} className={i === index ? 'current' : ''}>
                {!wide && <FootageButton item={step} open={open} />}
                <button onClick={() => open(step)}>
                  <span className="eyebrow">Chapter {number(i)}</span>
                  <h3>{step.title}</h3>
                </button>
                <p>{step.copy}</p>
                <Link to="/process" className="text-link">
                  {actions.process} <ArrowUpRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Tile({ item, open, inspect }) {
  const ref = useRef()
  const centered = useVisible(ref, 'center')
  const mobile = useQuery('(hover:none), (max-width:767px)')
  const [active, set] = useState(false)
  if (item.promise)
    return (
      <div className="promise dark">
        <ShieldCheck />
        <h3>{item.promise}</h3>
      </div>
    )
  if (item.stone) {
    const stone = products.find((s) => s.id === item.stone)
    return (
      <button onClick={() => inspect(stone)} className="macro">
        <StoneImage stone={stone} />
        <span className="micro">{stone.name}</span>
      </button>
    )
  }
  return (
    <button
      ref={ref}
      onMouseEnter={() => set(true)}
      onMouseLeave={() => set(false)}
      onFocus={(e) => set(e.target.matches(':focus-visible'))}
      onBlur={() => set(false)}
      onClick={() => open(item)}
      className="footage"
    >
      <Film item={item} priority={(mobile ? centered : active) ? 5 : 0} />
      <PlayMark />
      <span className="micro">{item.title}</span>
    </button>
  )
}

export default function Home() {
  const [film, open] = useState(null)
  const [image, inspect] = useState(null)
  return (
    <>
      <Hero open={open} modal={!!film} />
      <div className="trust dark">
        <div className="wrap">
          {site.trust.map((text, i) => {
            const Icon = pillars[i]
            return (
              <div key={text}>
                <Icon strokeWidth={1.25} />
                {text}
              </div>
            )
          })}
        </div>
      </div>
      <Documentary open={open} />
      <section className="section wrap">
        <SectionHeading index="02" section="facility" />
        <div className="mosaic">
          {site.mosaic.map((item, i) => (
            <Tile key={i} item={item} open={open} inspect={inspect} />
          ))}
        </div>
      </section>
      <section className="section wrap stone-index">
        <SectionHeading index="03" section="collection" />
        {categories.map((cat, i) => {
          const stones = products.filter((s) => s.category === cat)
          return (
            <Link key={cat} to={'/products?category=' + cat}>
              <span className="micro">{number(i)}</span>
              <h3>{cat}</h3>
              <span className="sample sheen">
                <StoneImage stone={stones.find((s) => s.featured)} />
              </span>
              <span className="details">{stones[0].finishes.slice(0, 3).join(' · ')}</span>
              <span>{stones.length} shades</span>
              <ArrowUpRight />
            </Link>
          )
        })}
      </section>
      <div className="quote dark">
        <ParallaxFrame>
          <StoneImage stone={products.find((s) => s.slug === 'granite-black-forest')} />
        </ParallaxFrame>
        <blockquote>{site.quote}</blockquote>
      </div>
      <section className="wrap section">
        <SectionHeading index="04" section="records" />
        <Link to="/certifications" className="seals">
          {[0, 1, 2, 4].map((i) => (
            <span key={i}>
              <ShieldCheck />
              {certificates[i].title}
            </span>
          ))}
          <b>
            {actions.status} <ChevronRight size={16} />
          </b>
        </Link>
      </section>
      <Callout />
      {film && <VideoLightboxModal item={film} close={() => open(null)} />}
      {image && <ImageLightboxModal item={image} close={() => inspect(null)} />}
    </>
  )
}

import { actions, showroom } from '../data/copy'
import { useState, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router'
import { Search, ChevronDown, Check, X } from 'lucide-react'
import { products, categories, custom, stoneMessage } from '../data/products'
import { pages } from '../data/siteConfig'
import StoneImage from '../components/StoneImage'
import ImageLightboxModal from '../components/ImageLightboxModal'
import { Chat } from '../components/SectionHeading'
import SlabPreview from '../components/SlabPreview'

function Details({ stone }) {
  return (
    <>
      <div className="chips">
        {stone.finishes.map((f) => (
          <span key={f}>{f}</span>
        ))}
      </div>
      <div className="spec-uses">
        <p>
          <b>Forms</b> {stone.forms.join(' · ')}
        </p>
        <p>
          <b>Applications</b> {stone.applications.join(' · ')}
        </p>
      </div>
    </>
  )
}

function Stage({ stone }) {
  const [zoom, setZoom] = useState(false)
  return (
    <section className="stage dark" aria-label="Selected stone">
      <SlabPreview stone={stone} onExpand={() => setZoom(true)} />
      <div className="spec">
        <div className="spec-title" aria-live="polite" aria-atomic="true">
          <h2>{stone.name}</h2>
          <span className="micro">{stone.category}</span>
        </div>
        <div className="spec-info">
          <Details stone={stone} />
        </div>
        <div className="spec-actions">
          <Chat style="gold" message={stoneMessage(stone)}>
            {actions.whatsapp}
          </Chat>
          <small id="preview-note">
            {showroom.preview}. {showroom.note}
          </small>
        </div>
      </div>
      {zoom && (
        <ImageLightboxModal
          item={stone}
          title={stone.name + ' · ' + showroom.preview}
          close={() => setZoom(false)}
        />
      )}
    </section>
  )
}

export default function Products() {
  const [params, update] = useSearchParams()
  const navigate = useNavigate()
  const grid = useRef()
  const [chosen, select] = useState(null)
  const category =
    categories.find((cat) => cat.toLowerCase() === params.get('category')?.toLowerCase()) || 'All'
  const search = params.get('q') || ''
  const matches = products.filter(
    (s) =>
      (category === 'All' || category === s.category) &&
      [s.name, s.category, s.colorFamily, ...s.finishes]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  )
  const stone =
    matches.find((s) => s.id === chosen) ||
    matches[0] ||
    products.find((s) => s.category === category) ||
    products[0]
  function filter(cat, q) {
    update(
      { ...(cat !== 'All' && { category: cat }), ...(q && { q }) },
      { replace: cat === category },
    )
    select(null)
    window.scrollTo(0, 0)
  }
  function move(e, i) {
    const cols = getComputedStyle(grid.current).gridTemplateColumns.split(' ').length
    const by = { ArrowDown: cols, ArrowUp: -cols, ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (!by) return
    e.preventDefault()
    const next = grid.current.children[i + by]
    if (next) {
      next.focus()
      next.scrollIntoView({ block: 'nearest' })
    }
  }
  return (
    <>
      <div className="showroom">
        <Stage stone={stone} />
        <section className="catalog">
          <div className="filters">
            <div className="flex items-center justify-between">
              <h1>{pages['/products'][1]}</h1>
              <span className="count" role="status">
                {matches.length} {matches.length === 1 ? 'shade' : 'shades'}
              </span>
            </div>
            <div className="tabs">
              {['All', ...categories].map((cat) => (
                <button
                  key={cat}
                  aria-pressed={cat === category}
                  onClick={() => filter(cat, search)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <label className="search">
              <Search size={17} />
              <input
                aria-label="Search stones"
                placeholder="Search by stone, colour or finish"
                value={search}
                onChange={(e) => filter(category, e.target.value)}
              />
              {search && (
                <button aria-label="Clear search" onClick={() => filter(category, '')}>
                  <X size={16} />
                </button>
              )}
            </label>
          </div>
          <details className="mobile-info">
            <summary>
              Slab specifications <ChevronDown size={16} />
            </summary>
            <Details stone={stone} />
          </details>
          <div className="tiles" ref={grid} role="group" aria-label="Select a stone">
            {matches.map((s, i) => (
              <button
                key={s.id}
                onKeyDown={(e) => move(e, i)}
                aria-label={s.name + ', ' + s.category + (s.image ? '' : ', illustration')}
                aria-pressed={stone.id === s.id}
                onClick={() => select(s.id)}
              >
                <span className="thumb">
                  <StoneImage stone={s} />
                  {stone.id === s.id && (
                    <span className="viewing">
                      <Check size={12} /> Viewing
                    </span>
                  )}
                </span>
                <strong>{s.name}</strong>
                <small>
                  {s.category}
                  {!s.image ? ' · Illustration' : ''}
                </small>
              </button>
            ))}
          </div>
          {!matches.length && (
            <div className="empty">
              <h3>No matching stones</h3>
              <button
                className="btn outline"
                onClick={() => navigate('/products', { replace: true })}
              >
                Reset filters
              </button>
            </div>
          )}
          <div className="source-card">
            <h3>{custom.title}</h3>
            <p>{custom.copy}</p>
            <Chat style="outline" message={custom.message}>
              {actions.source}
            </Chat>
          </div>
        </section>
      </div>
    </>
  )
}

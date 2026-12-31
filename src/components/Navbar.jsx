import { actions } from '../data/copy'
import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router'
import { ArrowUpRight, Menu } from 'lucide-react'
import { siteConfig as site, pages } from '../data/siteConfig'
import Dialog from './Dialog'

export function Logo() {
  return (
    <Link to="/" className="logo">
      <img src={site.logo} alt={site.name} width="216" height="58" />
    </Link>
  )
}
export function Links({ close }) {
  return (
    <nav aria-label="Main navigation">
      {Object.entries(pages).map(([path, [label]]) => (
        <NavLink key={path} to={path} onClick={close}>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
export default function Navbar() {
  const [open, set] = useState(false)
  const [scrolled, shadow] = useState(false)
  useEffect(() => {
    const scroll = () => shadow(window.scrollY > 4)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])
  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="wrap">
        <Logo />
        <Links />
        <Link to="/contact" className="btn gold">
          {actions.quote} <ArrowUpRight />
        </Link>
        <button
          aria-label="Open navigation"
          aria-expanded={open}
          className="menu"
          onClick={() => set(true)}
        >
          <Menu />
        </button>
        {open && (
          <Dialog drawer title="Menu" close={() => set(false)}>
            <Links close={() => set(false)} />
          </Dialog>
        )}
      </div>
    </header>
  )
}

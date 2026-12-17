import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { CHANNEL } from '../data/videos'
import { YouTube } from './Icons'
import './Nav.css'

const LINKS = [
  { id: '#articles', label: 'Health Library' },
  { id: '#news', label: 'Health News' },
  { id: '#tips', label: 'Everyday Tips' },
  { id: '#about', label: 'About Matthew' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const nav = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (hash) => (event) => {
    setOpen(false)
    if (pathname === '/') return
    event.preventDefault()
    navigate('/')
    window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  return (
    <>
      <header ref={nav} className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner container">
          <Link to="/" className="nav__brand" aria-label="MD-Neo Talks home">
            <span className="nav__mark" aria-hidden="true">M</span>
            <span className="nav__wordmark">MD-Neo Talks</span>
          </Link>
          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.id} href={link.id} className="nav__link" onClick={go(link.id)}>{link.label}</a>
            ))}
          </nav>
          <a className="btn nav__cta" href={CHANNEL.subscribeUrl} target="_blank" rel="noopener noreferrer">
            <YouTube size={17} /> Subscribe
          </a>
          <button className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            <span /><span />
          </button>
        </div>
      </header>
      <div className={`nav__mobile ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {LINKS.map((link) => (
          <a key={link.id} href={link.id} onClick={go(link.id)} tabIndex={open ? 0 : -1}>{link.label}</a>
        ))}
        <a className="btn nav__mobile-cta" href={CHANNEL.subscribeUrl} target="_blank"
          rel="noopener noreferrer" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          <YouTube size={18} /> Subscribe on YouTube
        </a>
      </div>
    </>
  )
}

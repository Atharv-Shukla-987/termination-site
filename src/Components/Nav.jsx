import React, { useEffect, useState } from 'react'

const links = [
  { href: '#how', label: 'How it works' },
  { href: '#rewards', label: 'Rewards' },
  { href: '#faq', label: 'FAQ' },
]

const RSVP_URL = 'https://rsvp.hackclub.community/termination'

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-ink/85 backdrop-blur-md border-b border-creame/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        {/* Brand */}
        <a href="#top" className="cursor-target flex items-center gap-3 select-none">
          <img
            src="/hclogo.png"
            alt="Hack Club"
            className="h-9 w-auto transition-transform duration-300 hover:rotate-6"
          />
          <span className="font-display text-lg uppercase tracking-[0.25em] text-creame">
            Termination
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-target font-mono text-xs uppercase tracking-[0.2em] text-creame/70 transition-colors hover:text-ember"
            >
              {l.label}
            </a>
          ))}
          <a href={RSVP_URL} target="_blank" rel="noreferrer" className="cursor-target btn-forge text-sm">
            RSVP →
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="cursor-target flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={`h-0.5 w-6 bg-creame transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 bg-creame transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 bg-creame transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-creame/10 bg-ink/95 px-5 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-[0.2em] text-creame/80 py-2 hover:text-ember"
            >
              {l.label}
            </a>
          ))}
          <a
            href={RSVP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="btn-forge mt-2 justify-center text-sm"
          >
            RSVP →
          </a>
        </nav>
      )}
    </header>
  )
}

export default Nav

import React from 'react'
import Reveal from './Reveal.jsx'

const RSVP_URL = 'https://rsvp.hackclub.community/termination'

const Footer = () => (
  <footer id="contact" className="relative mt-10">
    {/* Big CTA band */}
    <div className="relative overflow-hidden border-y border-ink bg-maroon-2 scanlines">
      <div className="hazard animate-hazard h-2 w-full opacity-70" />
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <Reveal>
          <p className="eyebrow">The arena is waiting</p>
          <h2
            className="mt-4 font-brand uppercase leading-[0.9] text-creame glow"
            style={{ fontSize: 'clamp(2.4rem, 8vw, 5rem)' }}
          >
            Time to <span className="text-ember">terminate</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-creame/70">
            Pitch your combat robot, earn your parts, and fight for the top spot at the IRL
            robowar in India. It's free — all it costs is your build hours.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={RSVP_URL} target="_blank" rel="noreferrer" className="cursor-target btn-forge text-lg">
              RSVP Now →
            </a>
            <a
              href="https://hackclub.com/slack/"
              target="_blank"
              rel="noreferrer"
              className="cursor-target btn-ghost"
            >
              Join the Slack
            </a>
          </div>
        </Reveal>
      </div>
      <div className="hazard animate-hazard h-2 w-full opacity-70" />
    </div>

    {/* Footer bar */}
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row">
      <div className="flex items-center gap-3">
        <img src="/hclogo.png" alt="Hack Club" className="h-8 w-auto" />
        <div>
          <p className="font-display uppercase tracking-[0.2em] text-creame">Termination</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-creame/40">
            A Hack Club YSWS
          </p>
        </div>
      </div>

      <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 font-mono text-xs uppercase tracking-[0.15em] text-creame/60">
        <a href="#how" className="cursor-target hover:text-ember">How it works</a>
        <a href="#rewards" className="cursor-target hover:text-ember">Rewards</a>
        <a href="#faq" className="cursor-target hover:text-ember">FAQ</a>
        <a href="https://hackclub.com/" target="_blank" rel="noreferrer" className="cursor-target hover:text-ember">
          Hack Club
        </a>
      </nav>
    </div>

    <p className="pb-8 text-center font-mono text-[11px] text-creame/35">
      Made with 🔩 &amp; ⚡ by Hack Clubbers · Hack Club is a 501(c)(3) non-profit
    </p>
  </footer>
)

export default Footer

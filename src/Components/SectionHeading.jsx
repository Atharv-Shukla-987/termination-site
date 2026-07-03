import React from 'react'
import Reveal from './Reveal.jsx'

// Shared section header: mono eyebrow + big display title + optional subtitle.
const SectionHeading = ({ eyebrow, title, subtitle, align = 'left' }) => (
  <Reveal className={align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}>
    <div className="flex items-center gap-3">
      {align !== 'center' && <span className="h-px w-10 bg-ember/60" />}
      <span className="eyebrow">{eyebrow}</span>
      {align === 'center' && <span className="h-px w-10 bg-ember/60" />}
    </div>
    <h2
      className="mt-3 font-display uppercase leading-[0.95] text-creame glow-blood"
      style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)', letterSpacing: '0.02em' }}
    >
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 max-w-2xl text-creame/70 leading-relaxed">{subtitle}</p>
    )}
  </Reveal>
)

export default SectionHeading

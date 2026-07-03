import React from 'react'

const words = ['Free', 'Design', 'Build', 'Fight', 'Win', 'Ship', 'Repeat']

// Full-bleed scrolling marquee band framed by hazard stripes.
const HazardStripe = () => {
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="flex items-center">
          <span className="px-6 font-display text-2xl uppercase tracking-[0.2em] text-creame md:text-3xl">
            {w}
          </span>
          <span className="text-ember">✦</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className="relative overflow-hidden border-y border-ink bg-blood/90">
      {/* top + bottom hazard edges */}
      <div className="hazard animate-hazard h-2 w-full opacity-80" />
      <div className="flex whitespace-nowrap py-4">
        <div className="animate-marquee flex">
          {row}
          {row}
        </div>
      </div>
      <div className="hazard animate-hazard h-2 w-full opacity-80" />
    </div>
  )
}

export default HazardStripe

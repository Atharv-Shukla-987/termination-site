import React from 'react'
import { steps } from '../data/steps.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const HowItWorks = () => (
  <section id="how" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
    <SectionHeading
      eyebrow="The Assembly Line"
      title="How it works"
      subtitle="Five stages from a Slack pitch to a robot in the arena. Every hour you log turns into currency you can spend on your build."
    />

    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <Reveal key={s.n} delay={i * 0.08}>
          <article className="panel hud-frame group h-full cursor-target p-6 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex items-start justify-between">
              <span className="font-brand text-5xl leading-none text-ember/90 glow">{s.n}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-creame/50 border border-creame/20 px-2 py-1">
                {s.tag}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl uppercase tracking-wide text-creame">
              {s.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-creame/65">{s.body}</p>
          </article>
        </Reveal>
      ))}

      {/* Closing CTA cell */}
      <Reveal delay={steps.length * 0.08}>
        <a
          href="https://rsvp.hackclub.community/termination"
          target="_blank"
          rel="noreferrer"
          className="cursor-target flex h-full min-h-[190px] flex-col items-start justify-center gap-3 border border-dashed border-ember/40 bg-ember/5 p-6 transition-colors hover:bg-ember/10"
        >
          <span className="eyebrow">Ready?</span>
          <span className="font-display text-2xl uppercase text-creame">
            Claim your <span className="text-ember">Tier</span> →
          </span>
          <span className="text-sm text-creame/60">
            Pitch your idea in #termination and get started.
          </span>
        </a>
      </Reveal>
    </div>
  </section>
)

export default HowItWorks

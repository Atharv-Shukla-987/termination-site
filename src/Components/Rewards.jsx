import React from 'react'
import { tiers, currencyFacts } from '../data/tiers.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const CurrencyCard = ({ icon, name, phase, blurb, accent }) => (
  <div className="panel relative overflow-hidden p-7">
    <div
      className="absolute -right-6 -top-6 text-8xl opacity-10 select-none"
      aria-hidden
    >
      {icon}
    </div>
    <div className="flex items-center gap-3">
      <span className="text-3xl" aria-hidden>{icon}</span>
      <h3 className="font-display text-2xl uppercase tracking-wide" style={{ color: accent }}>
        {name}
      </h3>
    </div>
    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-creame/50">
      {phase}
    </p>
    <p className="mt-4 text-sm leading-relaxed text-creame/70">{blurb}</p>
  </div>
)

const Rewards = () => (
  <section id="rewards" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
    <SectionHeading
      eyebrow="Currency & Funding"
      title="Screws & Bolts"
      subtitle="Log hours, earn currency, fund your robot. Screws power the online design phase; Bolts power the IRL build and unlock the shop."
    />

    {/* Two currencies */}
    <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
      <Reveal>
        <CurrencyCard
          icon="🔩"
          name="Screws"
          phase="Online · Design Phase"
          accent="#edd9cc"
          blurb="Earned while you design and document your robot. 1 Screw = $1 you can claim toward parts once your project is approved."
        />
      </Reveal>
      <Reveal delay={0.1}>
        <CurrencyCard
          icon="⚡"
          name="Bolts"
          phase="IRL · Build Phase"
          accent="#ff6a00"
          blurb="Earned while you build for real. Spend Bolts on shop rewards and travel stipends — leftover Screws convert to Bolts after you ship."
        />
      </Reveal>
    </div>

    {/* Tier table */}
    <Reveal>
      <div className="panel mt-8 overflow-hidden">
        <div className="hazard animate-hazard h-1.5 w-full opacity-70" />
        <div className="overflow-x-auto p-1">
          <table className="w-full min-w-[440px] border-collapse text-left">
            <thead>
              <tr className="font-mono text-[11px] uppercase tracking-[0.2em] text-ember">
                <th className="px-5 py-4">Tier</th>
                <th className="px-5 py-4">Screws / hr</th>
                <th className="px-5 py-4">Bolts / hr</th>
                <th className="px-5 py-4">Notes</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((t) => (
                <tr key={t.tier} className="border-t border-creame/10">
                  <td className="px-5 py-4">
                    <span className="font-display text-lg text-creame">{t.tier}</span>
                  </td>
                  <td className="px-5 py-4 font-display text-lg text-creame/90">
                    {t.screws}<span className="text-creame/40 text-sm"> 🔩</span>
                  </td>
                  <td className="px-5 py-4 font-display text-lg text-ember">
                    {t.bolts}<span className="text-ember/50 text-sm"> ⚡</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-creame/55">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Reveal>

    {/* Quick facts */}
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {currencyFacts.map((f, i) => (
        <Reveal key={f.k} delay={i * 0.08}>
          <div className="cursor-target h-full border border-creame/10 bg-ink/40 p-5">
            <p className="font-display text-xl text-ember">{f.k}</p>
            <p className="mt-2 text-sm leading-relaxed text-creame/65">{f.v}</p>
          </div>
        </Reveal>
      ))}
    </div>

    <p className="mt-8 border-l-2 border-blood pl-4 text-sm text-creame/55">
      <span className="font-mono uppercase tracking-[0.15em] text-ember">Note ·</span> We're a
      non-profit. Only spend funding on parts, bare-minimum tools and the cheapest PCB
      option. Unsure about a purchase? Ask in <span className="text-creame">#termination-help</span>.
    </p>
  </section>
)

export default Rewards

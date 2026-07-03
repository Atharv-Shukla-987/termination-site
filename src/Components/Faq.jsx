import React, { useState } from 'react'
import { faqGroups } from '../data/faqs.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const FaqItem = ({ q, a, id, openId, setOpenId }) => {
  const isOpen = openId === id
  return (
    <div className="border-b border-creame/10">
      <button
        onClick={() => setOpenId(isOpen ? null : id)}
        className="cursor-target flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display text-lg uppercase tracking-wide text-creame">{q}</span>
        <span
          className={`shrink-0 font-mono text-xl text-ember transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p
            className="pb-5 pr-8 text-sm leading-relaxed text-creame/65"
            dangerouslySetInnerHTML={{ __html: a }}
          />
        </div>
      </div>
    </div>
  )
}

const Faq = () => {
  const [openId, setOpenId] = useState('0-0')

  return (
    <section id="faq" className="relative mx-auto max-w-4xl px-5 py-24 md:py-32">
      <SectionHeading
        eyebrow="Intel Briefing"
        title="Frequently asked"
        subtitle="Everything you need before you pitch. Still confused? Ask in #termination-help."
        align="center"
      />

      <div className="mt-14 space-y-12">
        {faqGroups.map((group, gi) => (
          <Reveal key={group.group} delay={gi * 0.05}>
            <div>
              <h3 className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ember">
                <span className="h-px w-6 bg-ember/60" />
                {group.group}
              </h3>
              <div>
                {group.items.map((item, ii) => (
                  <FaqItem
                    key={`${gi}-${ii}`}
                    id={`${gi}-${ii}`}
                    q={item.q}
                    a={item.a}
                    openId={openId}
                    setOpenId={setOpenId}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Faq

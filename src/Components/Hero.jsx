import React from 'react'
import RoboArt from './RoboArt.jsx'

const RSVP_URL = 'https://rsvp.hackclub.community/termination'

// Rising sparks around the robot.
const Sparks = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: 14 }).map((_, i) => {
      const left = (i * 37) % 100
      const delay = (i % 7) * 0.6
      const dur = 2.4 + (i % 5) * 0.5
      return (
        <span
          key={i}
          className="absolute bottom-24 h-1 w-1 rounded-full bg-ember"
          style={{
            left: `${left}%`,
            boxShadow: '0 0 6px #ff6a00',
            animation: `spark-rise ${dur}s linear ${delay}s infinite`,
          }}
        />
      )
    })}
  </div>
)

const Hero = () => (
  <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
    <Sparks />

    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr]">
      {/* Copy */}
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 animate-pulse-ring rounded-full bg-ember" />
          <span className="eyebrow">Coming Soon · Hack Club YSWS</span>
        </div>

        <h1
          className="mt-5 font-brand uppercase leading-[0.82] text-creame glow"
          style={{ fontSize: 'clamp(3.2rem, 12vw, 8rem)', letterSpacing: '0.01em' }}
        >
          Termi<span className="text-ember">nation</span>
        </h1>

        <p className="mt-4 max-w-xl font-display text-xl uppercase tracking-[0.15em] text-creame/90 md:text-2xl">
          Build a robot. Enter the arena.
        </p>

        <p className="mt-5 max-w-xl text-creame/70 leading-relaxed">
          Termination is a <span className="text-creame">free</span> Hack Club hardware
          program. Design and build a combat robot from scratch, earn your parts, and get
          invited to an <span className="text-ember">IRL robowar in India</span> to fight
          for crazy prizes.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={RSVP_URL} target="_blank" rel="noreferrer" className="cursor-target btn-forge text-lg">
            RSVP Now →
          </a>
          <a href="#how" className="cursor-target btn-ghost">
            How it works
          </a>
        </div>

        {/* meta chips */}
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.15em] text-creame/60">
          <span><span className="text-ember">◈</span> Ages 13–18</span>
          <span><span className="text-ember">◈</span> 100% Free</span>
          <span><span className="text-ember">◈</span> Robowar · India</span>
        </div>
      </div>

      {/* Robot */}
      <div className="relative">
        <div className="hud-frame relative mx-auto max-w-md p-6">
          {/* rotating targeting ring */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="animate-spin-slow-rev h-[110%] w-[110%] rounded-full border border-dashed border-ember/25" />
          </div>
          <div className="animate-float">
            <RoboArt className="w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />
          </div>
          {/* HUD readout */}
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ember/80">
            <span>Unit · TX-01</span>
            <span className="animate-flicker">● Armed</span>
          </div>
        </div>
      </div>
    </div>

    {/* scroll cue */}
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-creame/40">
      Scroll ↓
    </div>
  </section>
)

export default Hero

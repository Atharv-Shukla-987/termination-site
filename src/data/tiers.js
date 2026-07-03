// Tier-based earn rates. Screws/hr in the online design phase, Bolts/hr on the IRL build.
export const tiers = [
  { tier: 'T1', screws: '6.5', bolts: '6.5', note: 'Most ambitious builds' },
  { tier: 'T2', screws: '5', bolts: '5', note: 'Solid mid-complexity' },
  { tier: 'T3', screws: '3.5', bolts: '3.5', note: 'Lean starter bots' },
]

// Quick currency facts surfaced in the Rewards section.
export const currencyFacts = [
  { k: '1 Screw', v: '= $1 to claim for parts once your design is approved' },
  { k: '8 Bolts', v: '= $8 travel stipend — stackable, no cap' },
  { k: 'Leftover Screws', v: 'convert to Bolts after you ship your build' },
]

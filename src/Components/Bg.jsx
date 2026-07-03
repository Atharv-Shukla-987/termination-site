import React from 'react'

// Fixed full-page atmosphere: blueprint grid + vignette + ember glows.
const Bg = () => (
  <div className="fixed inset-0 -z-10 bp-grid">
    {/* radial ember glow top-right */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(60% 50% at 80% 0%, rgba(255,106,0,0.14), transparent 60%),' +
          'radial-gradient(50% 50% at 15% 100%, rgba(112,4,4,0.35), transparent 60%)',
      }}
    />
    {/* dark vignette */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(120% 120% at 50% 40%, transparent 55%, rgba(8,8,8,0.85) 100%)',
      }}
    />
  </div>
)

export default Bg

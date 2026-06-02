import React from 'react'

const Robo = () => {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ff6a00" />
    </mesh>
  )
}

export default Robo

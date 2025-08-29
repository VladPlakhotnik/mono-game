import React, { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Mesh } from 'three'
import styled from 'styled-components'

const Container = styled.div`
  cursor: grab;
  width: 300px;
  height: 500px;
  border: 1px solid white;
  border-color: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
  border-radius: 20px;
`

const ComplexShape: React.FC = () => {
  const meshRef = useRef<Mesh>(null)

  return (
    <mesh ref={meshRef}>
      {/* Геометрия тора (torus) */}
      <torusGeometry args={[1, 0.4, 16, 100]} />
      {/* Материал (цвет фигуры) */}
      <meshStandardMaterial color='orange' />
    </mesh>
  )
}

export const SquareCanvas: React.FC = () => {
  return (
    <Container>
      <Canvas>
        {/* Источник света */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 5, 5]} />

        {/* Сложная вращающаяся фигура */}
        <ComplexShape />

        {/* Контролы для вращения */}
        <OrbitControls />
      </Canvas>
    </Container>
  )
}

import { Canvas } from '@react-three/fiber'
import { Container, ContinueButton } from './AvatarBuilder.styles'
import { BuilderUI } from '../../components/BuilderUI'
import { Environment } from './Environment/Environment'

export const AvatarBuilder: React.FC = () => {
  return (
    <Container>
      <BuilderUI />
      <Canvas camera={{ position: [-1, 1, 5], fov: 45 }} shadows>
        <color attach='background' args={['#555']} />
        <fog attach='fog' args={['#555', 15, 25]} />
        <group position-y={-1}>
          <Environment />
        </group>
      </Canvas>
      <ContinueButton>Continue</ContinueButton>
    </Container>
  )
}

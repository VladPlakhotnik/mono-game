/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { Canvas } from '@react-three/fiber'
import styled from 'styled-components'
import { Physics, RigidBody } from '@react-three/rapier'
import {
  Environment,
  Grid,
  Html,
  KeyboardControls,
  OrbitControls,
  useProgress,
} from '@react-three/drei'
import { Suspense, useEffect, useRef, useState } from 'react'
import Ecctrl, { EcctrlAnimation } from 'ecctrl'
import { useGLTF } from '@react-three/drei'
import wasdImg from '../../assets/img/wasd.png'
import backgroundMusic from '../../assets/sounds/backgroundMusic.mp3'
import demonGlb from '../../assets/model/Game/Demon.glb'
import locationGlb from '../../assets/model/Game/location2.glb'
import nightHdr from '../../assets/model/Game/night.hdr'

const Container = styled.div`
  width: 100vw;
  height: 100vh;
`
const GameWrapper = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
`

const LoadingWrapper = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
`

const WASD = styled.img`
  width: 300px;
  position: absolute;
  z-index: 99;
  top: 90%;
  left: 50%;
  transform: translate(-50%, -50%);
`

const StartGameButton = styled.div`
  cursor: pointer;
  position: absolute;
  width: 300px;
  height: 100px;
  background-color: #000;
  border-radius: 20px;
  color: #fff;
  z-index: 99;
  top: 70%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 30px;

  display: flex;
  justify-content: center;
  align-items: center;
`

const Lights = () => {
  return (
    <>
      {/* Мягкий рассеянный свет для общей подсветки сцены */}
      <ambientLight intensity={0.5} />

      {/* Направленный свет для создания теней */}
      <directionalLight
        intensity={1.5} // Интенсивность света
        position={[20, 20, 10]} // Позиция источника света
        castShadow
        shadow-mapSize-width={2048} // Разрешение теневой карты
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5} // Начало теневой области
        shadow-camera-far={50} // Конец теневой области
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />

      {/* Точка света для создания бликов (опционально) */}
      <pointLight intensity={1} position={[0, 10, 0]} castShadow />
    </>
  )
}

interface GLBType {
  nodes: any
  materials: any
  animations: any
  asset: any
  scenes: any
}

const Location = () => {
  const { nodes, materials } = useGLTF(locationGlb as string) as GLBType

  return (
    <group>
      {Object.keys(nodes).map(nodeKey => {
        const node = nodes[nodeKey]
        const materialKey = node.material && node.material.name
        const material = materials[materialKey] || undefined

        if (!node.geometry) {
          return null
        }

        return (
          <RigidBody key={node.uuid} type='fixed' colliders='trimesh'>
            <mesh
              geometry={node.geometry}
              material={materials.location1initialShadingGroup}
              position={[0, 0, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={0.2}
              receiveShadow
              castShadow
            />
          </RigidBody>
        )
      })}
    </group>
  )
}

useGLTF.preload(locationGlb)

const Floor = () => {
  return (
    <>
      <RigidBody type='fixed' colliders='hull'>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color='gray' />
        </mesh>
      </RigidBody>
      <Grid
        sectionSize={5}
        args={[100, 100]}
        position={[0, 0.1, 0]}
        cellColor='#fff'
      />
    </>
  )
}

const CharacterModel = () => {
  const { nodes, materials } = useGLTF(demonGlb as string) as GLBType

  Object.keys(materials).forEach(materialKey => {
    const material = materials[materialKey]

    material.metalness = -2
    material.roughness = 1
  })

  return (
    <group name='Root_Scene'>
      <group name='RootNode'>
        <group
          name='CharacterArmature'
          rotation={[-Math.PI / 2, 0, 0]}
          scale={50}
          position={[0, -0.8, 0]}
        >
          <primitive object={nodes.Root} />
        </group>
        <group name='Demon' rotation={[-Math.PI / 2, 0, 0]} scale={100}>
          <skinnedMesh
            name='Demon_1'
            geometry={nodes.Demon_1.geometry}
            material={materials.Demon_Main}
            skeleton={nodes.Demon_1.skeleton}
            receiveShadow
            castShadow
          />
          <skinnedMesh
            name='Demon_2'
            geometry={nodes.Demon_2.geometry}
            material={materials.Black}
            skeleton={nodes.Demon_2.skeleton}
            receiveShadow
            castShadow
          />
          <skinnedMesh
            name='Demon_3'
            geometry={nodes.Demon_3.geometry}
            material={materials.Eye_White}
            skeleton={nodes.Demon_3.skeleton}
            receiveShadow
            castShadow
          />
          <skinnedMesh
            name='Demon_4'
            geometry={nodes.Demon_4.geometry}
            material={materials.Eye_Black}
            skeleton={nodes.Demon_4.skeleton}
            receiveShadow
            castShadow
          />
        </group>
        <skinnedMesh
          name='Trident'
          geometry={nodes.Trident.geometry}
          material={materials.Black}
          skeleton={nodes.Trident.skeleton}
          position={[1.895, 1.734, -0.17]}
          scale={75.326}
          receiveShadow
          castShadow
        />
      </group>
    </group>
  )
}

useGLTF.preload(demonGlb)

const Loader = () => {
  const { progress } = useProgress()

  return (
    <Html center>
      <div style={{ color: 'white', fontSize: '2em', width: '300px' }}>
        Загрузка... {progress.toFixed(0)}%
      </div>
    </Html>
  )
}

export const Bunker = () => {
  const [gameStarted, setGameStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const keyboardMap = [
    { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
    { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
    { name: 'leftward', keys: ['ArrowLeft', 'KeyA'] },
    { name: 'rightward', keys: ['ArrowRight', 'KeyD'] },
    { name: 'jump', keys: ['Space'] },
    { name: 'run', keys: ['Shift'] },
    { name: 'action1', keys: ['1'] },
    { name: 'action2', keys: ['2'] },
    { name: 'action3', keys: ['3'] },
  ]
  const characterURL = demonGlb

  const animationSet = {
    idle: 'CharacterArmature|Idle',
    walk: 'CharacterArmature|Walk',
    run: 'CharacterArmature|Run',
    jump: 'CharacterArmature|Jump',
    jumpIdle: 'CharacterArmature|Jump_Idle',
    jumpLand: 'CharacterArmature|Jump_Land',
    fall: 'CharacterArmature|Duck',
    action1: 'CharacterArmature|Wave',
    action2: 'CharacterArmature|Death',
    action3: 'CharacterArmature|HitReact',
  }

  useEffect(() => {
    // Создаем аудио и сохраняем его в реф
    audioRef.current = new Audio(backgroundMusic)
    audioRef.current.loop = true
    audioRef.current.volume = 0.5

    // Очищаем аудио при размонтировании
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
    }
  }, [])

  const handleStartGame = () => {
    // Воспроизводим музыку только после нажатия кнопки
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.error('Audio play failed:', error)
      })
    }

    setGameStarted(true)
  }

  return (
    <Container>
      {gameStarted ? (
        <GameWrapper>
          <WASD src={wasdImg} />
          <Canvas
            shadows
            onPointerDown={e => {
              if (e.pointerType === 'mouse') {
                const canvas = e.target as HTMLCanvasElement

                if (canvas.requestPointerLock) {
                  canvas.requestPointerLock()
                }
              }
            }}
          >
            {/* <OrbitControls
              enableZoom
              enablePan={false}
              minPolarAngle={0}
              maxPolarAngle={Math.PI / 2.1}
            /> */}
            <Environment background files={nightHdr} />
            <Lights />
            <Suspense fallback={null}>
              <Physics timeStep={1 / 60}>
                <KeyboardControls map={keyboardMap}>
                  <Ecctrl
                    animated
                    position={[3, 1, 0]}
                    camMaxDis={7}
                    camFollowMult={2}
                  >
                    <EcctrlAnimation
                      characterURL={characterURL}
                      animationSet={animationSet}
                    >
                      <CharacterModel />
                    </EcctrlAnimation>
                  </Ecctrl>
                </KeyboardControls>
                <Location />
              </Physics>
            </Suspense>
          </Canvas>
        </GameWrapper>
      ) : (
        <LoadingWrapper>
          <Canvas>
            <Suspense fallback={<Loader />}>
              <Lights />
              <Environment background files={nightHdr} />
              <Physics timeStep={1 / 60}>
                <Location />
              </Physics>
            </Suspense>
          </Canvas>
          <StartGameButton onClick={handleStartGame}>
            Начать игру
          </StartGameButton>
        </LoadingWrapper>
      )}
    </Container>
  )
}

/* eslint-disable react/no-unknown-property */
/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import styled from 'styled-components'
import { Stats } from '@react-three/drei'

const CameraSetup: React.FC<{
  cameraRef: React.RefObject<THREE.PerspectiveCamera>
  cameraFlyRef: React.RefObject<THREE.PerspectiveCamera>
  isFlyMode: boolean
}> = ({ cameraRef, cameraFlyRef, isFlyMode }) => {
  const { set } = useThree()

  useEffect(() => {
    if (isFlyMode) {
      if (cameraFlyRef.current) {
        // Устанавливаем камеру для fly-mode
        set({ camera: cameraFlyRef.current })
      }
    } else if (cameraRef.current) {
      // Возвращаем обычную камеру
      set({ camera: cameraRef.current })
    }
  }, [isFlyMode, set, cameraRef, cameraFlyRef])

  return null
}

// Модель руки перед камерой
const PlayerHands: React.FC<{
  cameraRef: React.RefObject<THREE.PerspectiveCamera>
}> = ({ cameraRef }) => {
  const leftHandRef = useRef<THREE.Mesh>(null!)
  const rightHandRef = useRef<THREE.Mesh>(null!)

  useFrame(() => {
    if (cameraRef.current) {
      // Позиционируем руки перед игроком относительно камеры
      const camera = cameraRef.current

      if (leftHandRef.current) {
        leftHandRef.current.position.set(
          camera.position.x - 0.6,
          camera.position.y - 0.8,
          camera.position.z - 1.5,
        )
        leftHandRef.current.rotation.set(
          camera.rotation.x - 0.5,
          camera.rotation.y,
          camera.rotation.z,
        ) // Наклон по оси X
      }

      if (rightHandRef.current) {
        rightHandRef.current.position.set(
          camera.position.x + 0.6,
          camera.position.y - 0.8,
          camera.position.z - 1.5,
        )
        rightHandRef.current.rotation.set(
          camera.rotation.x - 0.5,
          camera.rotation.y,
          camera.rotation.z,
        ) // Наклон по оси X
      }
    }
  })

  return (
    <>
      {/* Левая рука */}
      <mesh ref={leftHandRef} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 32]} />
        <meshStandardMaterial color='peachpuff' />
      </mesh>

      {/* Правая рука */}
      <mesh ref={rightHandRef} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 32]} />
        <meshStandardMaterial color='peachpuff' />
      </mesh>
    </>
  )
}

const HumanModel: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const [wave, setWave] = useState(false) // Состояние махания рукой
  const leftArmRef = useRef<THREE.Mesh>(null!)
  const rightArmRef = useRef<THREE.Mesh>(null!)

  useEffect(() => {
    // Таймер для махания руками каждые 5 секунд
    const interval = setInterval(() => {
      setWave(prev => !prev)
    }, 5000)

    return () => clearInterval(interval) // Очищаем таймер при размонтировании
  }, [])

  useFrame(() => {
    const waveAmplitude = Math.PI / 4 // Угол поворота рук
    const waveSpeed = 0.005 // Скорость махания

    if (wave) {
      // Анимация для левой руки (махание)
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z =
          Math.sin(Date.now() * waveSpeed) * waveAmplitude
      }

      // Анимация для правой руки (махание)
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z =
          -Math.sin(Date.now() * waveSpeed) * waveAmplitude
      }
    } else {
      // Вернуть руки в исходное положение
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = 0
      }

      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = 0
      }
    }
  })

  return (
    <>
      {/* Тело */}
      <mesh position={[position[0], position[1] + 1, position[2]]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.5, 32]} />
        <meshStandardMaterial color='blue' />
      </mesh>

      {/* Голова */}
      <mesh position={[position[0], position[1] + 2.5, position[2]]} castShadow>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color='peachpuff' />
      </mesh>

      {/* Левая рука */}
      <mesh
        ref={leftArmRef}
        position={[position[0] - 0.7, position[1] + 1.5, position[2]]}
        castShadow
      >
        <cylinderGeometry args={[0.1, 0.1, 1, 32]} />
        <meshStandardMaterial color='blue' />
      </mesh>

      {/* Правая рука */}
      <mesh
        ref={rightArmRef}
        position={[position[0] + 0.7, position[1] + 1.5, position[2]]}
        castShadow
      >
        <cylinderGeometry args={[0.1, 0.1, 1, 32]} />
        <meshStandardMaterial color='blue' />
      </mesh>

      {/* Левая нога */}
      <mesh position={[position[0] - 0.2, position[1], position[2]]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1, 32]} />
        <meshStandardMaterial color='blue' />
      </mesh>

      {/* Правая нога */}
      <mesh position={[position[0] + 0.2, position[1], position[2]]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1, 32]} />
        <meshStandardMaterial color='blue' />
      </mesh>
    </>
  )
}

const Room: React.FC = () => {
  return (
    <>
      {/* Пол */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color='gray' roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Потолок */}
      <mesh position={[0, 10, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color='white' />
      </mesh>

      {/* Передняя стена */}
      <mesh position={[0, 5, -15]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color='black' roughness={0.7} />
      </mesh>

      {/* Задняя стена */}
      <mesh position={[0, 5, 15]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color='black' roughness={0.7} />
      </mesh>

      {/* Левая стена */}
      <mesh position={[-15, 5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color='darkblue' roughness={0.7} />
      </mesh>

      {/* Правая стена */}
      <mesh position={[15, 5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color='darkblue' roughness={0.7} />
      </mesh>

      {/* Освещение */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-5, 5, 5]} intensity={0.5} />

      {/* Объемный круглый стол (передвинут ближе и немного выше) */}
      <mesh position={[0, 1.5, -1]} castShadow receiveShadow>
        {' '}
        {/* Стол приподнят, чтобы были видны ножки */}
        <cylinderGeometry args={[3, 3, 0.2, 32]} />{' '}
        {/* Диаметр 3, высота 0.5 */}
        <meshStandardMaterial color='brown' roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Ножки стола (подняты выше, чтобы быть видимыми) */}
      <mesh position={[-1.5, 0.75, -1]} castShadow receiveShadow>
        {' '}
        {/* Ножки приподняты на уровень пола */}
        <cylinderGeometry args={[0.1, 0.1, 1.5, 16]} />
        <meshStandardMaterial color='darkbrown' />
      </mesh>
      <mesh position={[1.5, 0.75, -1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.5, 16]} />
        <meshStandardMaterial color='darkbrown' />
      </mesh>
      <mesh position={[0, 0.75, -0.75]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.5, 16]} />
        <meshStandardMaterial color='darkbrown' />
      </mesh>
      <mesh position={[0, 0.75, -1.25]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.5, 16]} />
        <meshStandardMaterial color='darkbrown' />
      </mesh>

      {/* Модели людей вокруг стола */}
      <HumanModel position={[-4, 0, 0]} />
      <HumanModel position={[4, 0, 0]} />
      <HumanModel position={[0, 0, -6]} />
    </>
  )
}
const CameraController: React.FC<{
  cameraRef: React.RefObject<THREE.PerspectiveCamera>
}> = ({ cameraRef }) => {
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 }) // Целевое вращение камеры
  const [currentRotation, setCurrentRotation] = useState({ x: 0, y: 0 }) // Текущее вращение камеры
  const [isLocked, setIsLocked] = useState(false) // Состояние блокировки указателя

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!isLocked) return

      const movementX = event.movementX || 0
      const movementY = event.movementY || 0

      // Обновляем целевое состояние для поворота
      setTargetRotation(prevRotation => ({
        x: Math.max(
          -Math.PI / 4,
          Math.min(Math.PI / 4, prevRotation.x - movementY * 0.002),
        ), // Ограничиваем поворот по оси X
        y: Math.max(
          -Math.PI / 6,
          Math.min(Math.PI / 6, prevRotation.y - movementX * 0.002),
        ), // Ограничиваем поворот по оси Y (только вперед)
      }))
    }

    const handlePointerLockChange = () => {
      setIsLocked(document.pointerLockElement !== null) // Обновляем состояние блокировки указателя
    }

    // Добавляем слушатели событий
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('pointerlockchange', handlePointerLockChange)

    return () => {
      // Убираем слушатели событий
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('pointerlockchange', handlePointerLockChange)
    }
  }, [isLocked])

  useFrame(() => {
    if (cameraRef.current) {
      // Интерполяция вращения камеры для плавного движения
      setCurrentRotation(prevRotation => ({
        x: THREE.MathUtils.lerp(prevRotation.x, targetRotation.x, 0.1), // Плавное движение по X
        y: THREE.MathUtils.lerp(prevRotation.y, targetRotation.y, 0.1), // Плавное движение по Y
      }))

      cameraRef.current.rotation.x = currentRotation.x
      cameraRef.current.rotation.y = currentRotation.y
    }
  })

  return null
}

// Главный компонент игры

const FlyModeCameraController: React.FC<{
  cameraRef: React.RefObject<THREE.PerspectiveCamera>
}> = ({ cameraRef }) => {
  const [movement, setMovement] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
  })

  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const speed = 0.1
  const sensitivity = 0.002

  // Обрабатываем движение мыши для вращения камеры
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const movementX = event.movementX || 0
      const movementY = event.movementY || 0

      setRotation(prev => ({
        x: prev.x - movementY * sensitivity,
        y: prev.y - movementX * sensitivity,
      }))
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
          setMovement(prev => ({ ...prev, forward: true }))
          break
        case 'KeyS':
          setMovement(prev => ({ ...prev, backward: true }))
          break
        case 'KeyA':
          setMovement(prev => ({ ...prev, left: true }))
          break
        case 'KeyD':
          setMovement(prev => ({ ...prev, right: true }))
          break
        case 'Space':
          setMovement(prev => ({ ...prev, up: true }))
          break
        case 'ShiftLeft':
          setMovement(prev => ({ ...prev, down: true }))
          break
        default:
          break
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
          setMovement(prev => ({ ...prev, forward: false }))
          break
        case 'KeyS':
          setMovement(prev => ({ ...prev, backward: false }))
          break
        case 'KeyA':
          setMovement(prev => ({ ...prev, left: false }))
          break
        case 'KeyD':
          setMovement(prev => ({ ...prev, right: false }))
          break
        case 'Space':
          setMovement(prev => ({ ...prev, up: false }))
          break
        case 'ShiftLeft':
          setMovement(prev => ({ ...prev, down: false }))
          break
        default:
          break
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  useFrame(() => {
    if (cameraRef.current) {
      // Обновляем вращение камеры
      cameraRef.current.rotation.x = rotation.x
      cameraRef.current.rotation.y = rotation.y

      const direction = new THREE.Vector3()

      cameraRef.current.getWorldDirection(direction)

      // Обновляем позицию камеры на основе направления
      if (movement.forward) {
        cameraRef.current.position.addScaledVector(direction, speed)
      }

      if (movement.backward) {
        cameraRef.current.position.addScaledVector(direction, -speed)
      }

      const right = new THREE.Vector3()

      right.crossVectors(cameraRef.current.up, direction).normalize()

      if (movement.left) {
        cameraRef.current.position.addScaledVector(right, -speed)
      }

      if (movement.right) {
        cameraRef.current.position.addScaledVector(right, speed)
      }

      if (movement.up) {
        cameraRef.current.position.y += speed
      }

      if (movement.down) {
        cameraRef.current.position.y -= speed
      }
    }
  })

  return null
}

export const BunkerGame: React.FC = () => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!) // Ссылка на камеру
  const cameraFlyRef = useRef<THREE.PerspectiveCamera>(null!)
  const [isFlyMode, setIsFlyMode] = useState(false)

  const handleClick = () => {
    // Захват указателя
    document.body.requestPointerLock()
  }

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'KeyF') {
        setIsFlyMode(prev => !prev)
      }
    }

    document.addEventListener('keydown', handleKeyPress)

    return () => {
      document.removeEventListener('keydown', handleKeyPress)
    }
  }, [])

  return (
    <GameContainer onClick={handleClick}>
      <Canvas
        camera={{ position: [0, 2, 5], fov: 55 }}
        style={{ width: '100vw', height: '100vh', backgroundColor: '#000' }}
        onCreated={state => {
          cameraRef.current = state.camera as THREE.PerspectiveCamera // Приведение типа камеры к PerspectiveCamera
        }}
      >
        <CameraController cameraRef={cameraRef} />
        <PlayerHands cameraRef={isFlyMode ? cameraFlyRef : cameraRef} />
        <Room />
        <Stats />
      </Canvas>
    </GameContainer>
  )
}

// Стили для игры
const GameContainer = styled.div`
  width: 100vw;
  height: 100vh;
  cursor: none; /* Скрытие курсора */
`

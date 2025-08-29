/* eslint-disable @typescript-eslint/no-unnecessary-condition */
/* eslint-disable consistent-return */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { useAnimations, useFBX, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useRef } from 'react'
import { Group } from 'three'
import armatureGlb from '../../../assets/model/Avatar/Armature.glb'
import idleFbx from '../../../assets/model/Avatar/Idle.fbx'
import { Asset } from '../Asset/Asset'
import { useAssetsManager } from '../../../atom/assetsState'
import { GLBType } from '../../Bunker/types'

interface AvatarProps {
  position?: [number, number, number]
}

export const Avatar: React.FC<AvatarProps> = props => {
  const group = useRef<Group | null>(null)
  const armature = useGLTF(armatureGlb) as GLBType

  const { animations: idleAnimations } = useFBX(idleFbx as string)

  const { assets } = useAssetsManager()

  // const { actions: idleActions } = useAnimations(idleAnimations, group)
  const { actions } = useAnimations(idleAnimations, group)

  useEffect(() => {
    actions['mixamo.com']?.play()
  }, [actions])

  return (
    <group ref={group} {...props} dispose={null}>
      <group name='Scene'>
        <group name='Armature' rotation={[0, 0, 0]} scale={0.01}>
          <primitive object={armature.nodes.mixamorigHips} />
          {assets.map(asset =>
            asset.url ? (
              <Suspense key={asset.id}>
                <Asset
                  url={asset.url}
                  skeleton={armature.nodes.Plane.skeleton}
                />
              </Suspense>
            ) : null,
          )}
        </group>
      </group>
    </group>
  )
}

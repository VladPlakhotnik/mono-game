/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import { Mesh, Material, BufferGeometry, Skeleton } from 'three'

interface AssetProps {
  url: string
  skeleton: Skeleton
}

interface SkinnedMeshItem {
  geometry: BufferGeometry
  material: Material | Material[]
}

export const Asset = ({ url, skeleton }: AssetProps) => {
  const { scene } = useGLTF(url)

  const attachedItems = useMemo(() => {
    const items: SkinnedMeshItem[] = []

    scene.traverse(child => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh

        items.push({ geometry: mesh.geometry, material: mesh.material })
      }
    })

    return items
  }, [scene])

  return (
    <>
      {attachedItems?.map((item, idx) => (
        <skinnedMesh
          key={idx}
          geometry={item.geometry}
          material={item.material}
          skeleton={skeleton}
          castShadow
          receiveShadow
        />
      ))}
    </>
  )
}

import { atom, useRecoilState } from 'recoil'
import { v4 as uuidv4 } from 'uuid'
import headGlb from '../assets/model/Avatar/Head.001.glb'
import hairGlb from '../assets/model/Avatar/Hair.005.glb'
import eyesGlb from '../assets/model/Avatar/Eyes.001.glb'
import bodyGlb from '../assets/model/Avatar/NakedFullBody.glb'
import bottomGlb from '../assets/model/Avatar/Bottom.001.glb'
import topGlb from '../assets/model/Avatar/Top.001.glb'
import shoesGlb from '../assets/model/Avatar/Shoes.002.glb'

interface Assets {
  id: string
  name: string
  url: string | null
}

export const assetsState = atom<Assets[]>({
  key: 'assetsState',
  default: [
    {
      id: uuidv4(),
      name: 'Head',
      url: headGlb,
    },
    {
      id: uuidv4(),
      name: 'Hair',
      url: hairGlb,
    },
    {
      id: uuidv4(),
      name: 'Eyes',
      url: eyesGlb,
    },
    {
      id: uuidv4(),
      name: 'Body',
      url: bodyGlb,
    },
    {
      id: uuidv4(),
      name: 'Top',
      url: topGlb,
    },
    {
      id: uuidv4(),
      name: 'Bottom',
      url: bottomGlb,
    },
    {
      id: uuidv4(),
      name: 'Shoes',
      url: shoesGlb,
    },
  ],
})

export const useAssetsManager = () => {
  const [assets, setAssets] = useRecoilState(assetsState)

  const handleChangeAsset = (type: string, url: string) => {
    const updatedAssets = assets.map(asset =>
      asset.name === type ? { ...asset, url } : asset,
    )

    setAssets(updatedAssets)
  }

  return {
    assets,
    setAssets,
    handleChangeAsset,
  }
}

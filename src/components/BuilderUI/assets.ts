import head1Glb from '../../assets/model/Avatar/Head.001.glb'
import head2Glb from '../../assets/model/Avatar/Head.002.glb'
import head3Glb from '../../assets/model/Avatar/Head.003.glb'
import head4Glb from '../../assets/model/Avatar/Head.004.glb'

import hair1Glb from '../../assets/model/Avatar/Hair.001.glb'
import hair2Glb from '../../assets/model/Avatar/Hair.002.glb'
import hair3Glb from '../../assets/model/Avatar/Hair.003.glb'
import hair4Glb from '../../assets/model/Avatar/Hair.004.glb'
import hair5Glb from '../../assets/model/Avatar/Hair.005.glb'
import hair6Glb from '../../assets/model/Avatar/Hair.006.glb'
import hair7Glb from '../../assets/model/Avatar/Hair.007.glb'
import hair8Glb from '../../assets/model/Avatar/Hair.008.glb'
import hair9Glb from '../../assets/model/Avatar/Hair.009.glb'

import eyes1Glb from '../../assets/model/Avatar/Eyes.001.glb'
import eyes2Glb from '../../assets/model/Avatar/Eyes.002.glb'
import eyes3Glb from '../../assets/model/Avatar/Eyes.003.glb'

import top1Glb from '../../assets/model/Avatar/Top.001.glb'
import top2Glb from '../../assets/model/Avatar/Top.002.glb'
import top3Glb from '../../assets/model/Avatar/Top.003.glb'

import bottom1Glb from '../../assets/model/Avatar/Bottom.001.glb'
import bottom2Glb from '../../assets/model/Avatar/Bottom.002.glb'

export type TabType = 'Head' | 'Hair' | 'Eyes' | 'Top' | 'Bottom'

export const assetsData: Record<TabType, { name: string; glb: string }[]> = {
  Head: [
    { name: 'Head 1', glb: head1Glb },
    { name: 'Head 2', glb: head2Glb },
    { name: 'Head 3', glb: head3Glb },
    { name: 'Head 4', glb: head4Glb },
  ],
  Hair: [
    { name: 'Hair 1', glb: hair1Glb },
    { name: 'Hair 2', glb: hair2Glb },
    { name: 'Hair 3', glb: hair3Glb },
    { name: 'Hair 4', glb: hair4Glb },
    { name: 'Hair 5', glb: hair5Glb },
    { name: 'Hair 6', glb: hair6Glb },
    { name: 'Hair 7', glb: hair7Glb },
    { name: 'Hair 8', glb: hair8Glb },
    { name: 'Hair 9', glb: hair9Glb },
  ],
  Eyes: [
    { name: 'Eyes 1', glb: eyes1Glb },
    { name: 'Eyes 2', glb: eyes2Glb },
    { name: 'Eyes 3', glb: eyes3Glb },
  ],
  Top: [
    { name: 'Top 1', glb: top1Glb },
    { name: 'Top 2', glb: top2Glb },
    { name: 'Top 3', glb: top3Glb },
  ],
  Bottom: [
    { name: 'Bottom 1', glb: bottom1Glb },
    { name: 'Bottom 2', glb: bottom2Glb },
  ],
}

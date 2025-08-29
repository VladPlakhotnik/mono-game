import React from 'react'
import { Container } from './Tag.styles'
import { COLORS } from '../../styles/theme'

export enum TagEnum {
  Design = 'Design',
  Frontend = 'Frontend',
  Backend = 'Backend',
  Bug = 'Bug',
}

interface TagProps {
  type: TagEnum
}

const tagColors: Record<TagEnum, string> = {
  [TagEnum.Design]: COLORS.LAVENDER,
  [TagEnum.Frontend]: COLORS.GREEN,
  [TagEnum.Backend]: COLORS.BLACK,
  [TagEnum.Bug]: COLORS.MAIN,
}

export const Tag: React.FC<TagProps> = ({ type }) => {
  const bgColor = tagColors[type]

  return <Container bgColor={bgColor}>{type}</Container>
}

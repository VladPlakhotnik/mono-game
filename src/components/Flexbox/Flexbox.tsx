import React from 'react'
import { Flex } from './Flexbox.styles'

interface FlexboxType {
  justify?: string
  direction?: string
  align?: string
  wrap?: string
  gap?: string
  children: React.ReactNode
}
export const Flexbox: React.FC<FlexboxType> = props => {
  return <Flex {...props} />
}

import styled from 'styled-components'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div<{ bgColor: string }>`
  background-color: ${props => props.bgColor};
  width: 20%;
  color: ${COLORS.WHITE};
  font-size: ${FONT_SIZE.SMALL};
  padding: 0 8px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
`

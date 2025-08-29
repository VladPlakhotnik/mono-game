import styled from 'styled-components'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  margin-top: 50px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const Box = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  margin-top: 100px;
`

export const Title = styled.h1`
  font-size: ${FONT_SIZE.XXLARGE};
`

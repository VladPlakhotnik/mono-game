import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  width: 90%;
  height: 100px;
`
export const LogoBox = styled.div`
  display: flex;
  align-items: center;
`

export const Beta = styled.div`
  position: relative;
  color: ${COLORS.WHITE};
  background-color: ${COLORS.MAIN};
  font-size: ${FONT_SIZE.SMALL};
  border-radius: 10px;
  padding: 1px 5px;
  bottom: 10px;
  left: 10px;
`

export const Logo = styled.h1`
  font-size: ${FONT_SIZE.XXLARGE};
  font-weight: 600;
`

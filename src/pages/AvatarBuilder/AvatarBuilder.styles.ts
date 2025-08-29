import styled from 'styled-components'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: ${COLORS.BG};
`
export const ContinueButton = styled.div`
  position: absolute;
  bottom: 5%;
  right: 5%;
  width: 200px;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${COLORS.MAIN};
  border-radius: 20px;
  cursor: pointer;
  font-size: ${FONT_SIZE.LARGE};
  transition: transform ease 0.3s;

  &:hover {
    transform: scale(1.1);
  }
`

import styled from 'styled-components'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Title = styled.h1`
  margin: 20px 0;
`

export const Box = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  margin-top: 50px;
`

export const NewBoard = styled.div`
  font-size: ${FONT_SIZE.LARGE};
  display: flex;
  justify-content: center;
  align-items: center;
  width: 300px;
  height: 200px;
  background-color: ${COLORS.GREY};
  border: 3px dotted ${COLORS.MAIN};
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

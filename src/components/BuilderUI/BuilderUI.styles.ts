import styled from 'styled-components'
import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  position: absolute;
  display: flex;
  gap: 10px;
  left: 2%;
  top: 5%;
  z-index: 9;
  height: 90%;
`

export const Content = styled.div`
  width: 300px;
  height: 100%;
  background-color: ${COLORS.GREY};
  border-radius: 20px;
`
export const Box = styled.div`
  padding: 40px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const Asset = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 10px;
  border: 1px solid ${COLORS.WHITE};

  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`

export const Tabs = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 30px;
`
export const Tab = styled.div<{ active?: boolean }>`
  width: 100px;
  height: 100px;
  border-radius: 20px;
  background-color: ${props => (props.active ? COLORS.MAIN : COLORS.GREY)};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${COLORS.MAIN};
  }
`

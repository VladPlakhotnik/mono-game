import styled from 'styled-components'
import { LuX } from 'react-icons/lu'
import { COLORS } from '../../styles/theme'

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99;
`

export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: ${COLORS.GREY};
  padding: 20px;
  border-radius: 8px;
  width: 400px;
  color: ${COLORS.WHITE};
`

export const Header = styled.h2`
  margin: 0 0 20px;
  font-size: 1.5rem;
  text-align: center;
`

export const BackgroundSelection = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
`

export const BackgroundImage = styled.div<{ image: string; selected: boolean }>`
  width: 60px;
  height: 60px;
  background-image: url(${props => props.image});
  background-size: cover;
  border-radius: 4px;
  border: ${props =>
    props.selected ? `2px solid ${COLORS.MAIN}` : '2px solid transparent'};
  cursor: pointer;

  &:hover {
    border-color: ${COLORS.MAIN};
  }
`

export const ColorSelection = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
`

export const ColorBox = styled.div<{ color: string; selected: boolean }>`
  width: 40px;
  height: 40px;
  background-color: ${props => props.color};
  border-radius: 4px;
  border: ${props =>
    props.selected ? `2px solid ${COLORS.MAIN}` : '2px solid transparent'};
  cursor: pointer;

  &:hover {
    border-color: ${COLORS.MAIN};
  }
`

export const Input = styled.input`
  font-family: inherit;
  width: 80%;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ccc;
  margin-bottom: 20px;
  font-size: 1rem;

  &:focus {
    border-color: ${COLORS.MAIN};
    outline: none;
  }
`

export const Select = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid ${COLORS.WHITE};
  margin-bottom: 20px;
  font-size: 1rem;

  &:focus {
    border-color: ${COLORS.MAIN};
    outline: none;
  }
`

export const CreateButton = styled.button`
  font-family: inherit;
  width: 50%;
  padding: 12px;
  background-color: ${COLORS.MAIN};
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  color: ${COLORS.WHITE};
  cursor: pointer;

  &:disabled {
    background-color: ${COLORS.LIGHT_GREY};
    cursor: not-allowed;
  }
`

export const CrossSvg = styled(LuX)`
  cursor: pointer;
  position: relative;
  left: 50px;
  bottom: 200px;
  width: 30px;
  height: 30px;
`

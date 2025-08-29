import styled from 'styled-components'
import { LuX } from 'react-icons/lu'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  color: ${COLORS.WHITE};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
`

export const Modal = styled.div`
  background: white;
  padding: 20px;
  width: 600px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  background-color: ${COLORS.BG};

  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Title = styled.h2`
  font-size: ${FONT_SIZE.XXLARGE};
  font-weight: 600;
  margin: 20px 0 50px 0;
`

export const InputBox = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 30px;

  p {
    margin-bottom: 10px;
  }
`

export const Input = styled.input`
  font-family: inherit;
  background-color: ${COLORS.BG};
  color: ${COLORS.WHITE};
  width: 300px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${COLORS.WHITE};
`

export const Textarea = styled.textarea`
  font-family: inherit;
  width: 300px;
  height: 80px;
  border: 1px solid ${COLORS.WHITE};
  padding: 10px;
  border-radius: 10px;
  resize: none;
  background-color: ${COLORS.BG};
  color: ${COLORS.WHITE};
`

export const CreationButton = styled.div`
  cursor: pointer;
  background-color: ${COLORS.MAIN};
  color: ${COLORS.WHITE};
  padding: 15px 30px;
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const CrossSvg = styled(LuX)`
  cursor: pointer;
  position: relative;
  left: 50px;
  bottom: 300px;
  width: 30px;
  height: 30px;
`

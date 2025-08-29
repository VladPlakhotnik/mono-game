import styled from 'styled-components'
import { COLORS } from '../../styles/theme'

export const ModalOverlay = styled.div`
  position: absolute;
  top: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99;
`

export const ModalContainer = styled.div`
  background-color: ${COLORS.GREY};
  border-radius: 10px;
  padding: 10px;
  width: 200px;
`

export const ModalHeader = styled.div`
  text-align: center;
  margin: 15px 0;
`

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
`

export const ModalContent = styled.div`
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

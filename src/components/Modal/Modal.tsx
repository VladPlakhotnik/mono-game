import React, { ReactNode } from 'react'
import {
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  ModalContent,
} from './Modal.styles'

interface ModalProps {
  title?: string
  children?: ReactNode
  isOpen: boolean
}

export const Modal: React.FC<ModalProps> = ({ title, children, isOpen }) => {
  if (!isOpen) return null

  return (
    <ModalOverlay>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
        </ModalHeader>
        <ModalContent>{children}</ModalContent>
      </ModalContainer>
    </ModalOverlay>
  )
}

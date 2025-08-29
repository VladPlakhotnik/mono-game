import React from 'react'
import { useModalManager } from '../../atom/modalState'
import {
  Container,
  EmptyNotifications,
  FileSvg,
  NotificationsSvg,
} from './Notifications.styles'
import { Modal } from '../Modal'

export const Notifications: React.FC = () => {
  const { isModalOpen, handleModal } = useModalManager()

  return (
    <>
      <Container
        onClick={() => handleModal('notification')}
        hasNotifications={!!true}
      >
        <NotificationsSvg />
      </Container>
      <Modal isOpen={isModalOpen('notification')} title='Notifications'>
        <EmptyNotifications>
          <FileSvg />
          <p>Empty</p>
        </EmptyNotifications>
      </Modal>
    </>
  )
}

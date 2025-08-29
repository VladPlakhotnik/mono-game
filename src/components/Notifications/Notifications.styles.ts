import styled from 'styled-components'
import { IoNotifications } from 'react-icons/io5'
import { ImFileEmpty } from 'react-icons/im'
import { COLORS } from '../../styles/theme'

interface NotificationsProps {
  hasNotifications: boolean
}
export const Container = styled.div<NotificationsProps>`
  cursor: pointer;
  position: relative;
  padding: 10px 15px;
  border-radius: 10px;

  &::after {
    content: '';
    display: ${({ hasNotifications }) => (hasNotifications ? 'block' : 'none')};
    position: absolute;
    top: 0;
    right: -5px;
    width: 10px;
    height: 10px;
    background-color: ${COLORS.MAIN};
    border-radius: 50%;
  }

  &:hover {
    background-color: ${COLORS.GREY};
  }
`
export const NotificationsSvg = styled(IoNotifications)`
  scale: 2;
`
export const FileSvg = styled(ImFileEmpty)`
  scale: 2;
`

export const EmptyNotifications = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin: 30px 0;
  color: ${COLORS.LIGHT_GREY};
`

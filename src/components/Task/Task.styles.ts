import styled from 'styled-components'
import { LuCalendarClock } from 'react-icons/lu'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div<{ isDragging: boolean }>`
  cursor: pointer;
  width: 250px;
  min-height: 50px;
  padding: 10px 20px;
  color: ${COLORS.WHITE};
  background-color: ${COLORS.GREY};
  border: 1px dashed ${COLORS.WHITE};
  border-radius: 10px;
  margin-top: 20px;
  transition: transform 0.3s ease;
  opacity: ${({ isDragging }) => (isDragging ? '0.6' : 'none')};
  box-shadow: ${({ isDragging }) =>
    isDragging ? '8px 8px 8px rgba(265,265 , 265, 0.7)' : 'none'};
  transform: ${({ isDragging }) => (isDragging ? 'rotate(10deg)' : 'none')};
`

export const AssigneeBox = styled.div`
  display: flex;
  align-items: center;
`

export const Title = styled.p`
  font-size: ${FONT_SIZE.MEDIUM};
  margin: 5px 0;
`

export const TaskImage = styled.img`
  width: 100%;
`

export const Description = styled.p`
  font-size: ${FONT_SIZE.SMALL};
  color: ${COLORS.WHITE};
  font-weight: 300;
`

export const AssigneeImg = styled.img`
  width: 25px;
  height: 25px;
  border-radius: 20px;
`

export const DueDate = styled.div`
  display: flex;
  font-size: ${FONT_SIZE.XSMALL};
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`

export const Box = styled.div`
  margin-top: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const DueDateSvg = styled(LuCalendarClock)`
  width: 20px;
  height: 20px;
`

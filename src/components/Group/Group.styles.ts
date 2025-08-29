import styled from 'styled-components'
import { LuChevronLeft, LuChevronDown, LuAlignJustify } from 'react-icons/lu'
import { COLORS } from '../../styles/theme'

interface OpenContainerProps {
  taskCount: number
}

export const OpenContainer = styled.div<OpenContainerProps>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-shrink: 0;
  color: ${COLORS.BG};
  width: 350px;
  background-color: ${COLORS.BG};
  border-radius: 10px;
  height: 720px;
  border: 1px solid ${COLORS.WHITE};
  margin-right: 50px;
`

export const ClosedContainer = styled.div`
  color: ${COLORS.BG};
  background-color: ${COLORS.WHITE};
  width: 60px;
  height: 200px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: center;
  writing-mode: vertical-rl;
  flex-shrink: 0;
  margin-right: 50px;
`

export const TaskList = styled.div`
  width: 100%;
  color: ${COLORS.WHITE};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${COLORS.WHITE};
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${COLORS.BG};
    border-radius: 10px;
    border: 2px solid ${COLORS.WHITE};
  }
`

export const GroupHeader = styled.div`
  background-color: ${COLORS.GREY};
  border-bottom: 1px solid ${COLORS.WHITE};
  color: ${COLORS.WHITE};
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top-right-radius: 10px;
  border-top-left-radius: 10px;
`

export const GroupFooter = styled.div`
  display: flex;
  justify-content: center;
  border-top: 1px solid ${COLORS.WHITE};
`

export const CreationTaskButton = styled.div`
  cursor: pointer;
  text-align: center;
  width: 30%;
  margin: 20px 0;
  border: 2px dotted ${COLORS.WHITE};
  color: ${COLORS.WHITE};
  padding: 10px 25px;
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const Counter = styled.div`
  border: 1px solid ${COLORS.WHITE};
  padding: 0 10px;
  border-radius: 10px;
  margin-left: 10px;
`

export const GroupHeaderBox = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`

export const ToggleIcon = styled.div`
  margin-right: 8px;
  transform: rotate(0deg);
  transition: transform 0.3s ease;
`

export const HeaderText = styled.div`
  display: flex;
  align-items: center;
  white-space: nowrap;
  text-align: center;
  font-size: 16px;
`

export const DownSvg = styled(LuChevronDown)`
  cursor: pointer;
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(-120deg);
  }
`
export const GroupOption = styled(LuAlignJustify)`
  cursor: pointer;
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.2);
  }
`

export const LeftSvg = styled(LuChevronLeft)`
  cursor: pointer;
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(-60deg);
  }
`

export const CreationTask = styled.div`
  cursor: pointer;
  margin: 20px 0;
  border: 2px dotted ${COLORS.WHITE};
  padding: 10px 25px;

  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

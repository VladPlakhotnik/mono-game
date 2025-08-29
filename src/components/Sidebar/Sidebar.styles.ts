import styled from 'styled-components'
import {
  LuHome,
  LuCalendarDays,
  LuListTodo,
  LuShoppingBag,
  LuGamepad2,
} from 'react-icons/lu'

import { COLORS } from '../../styles/theme'

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  height: 100vh;
`

export const Container = styled.div<{ isCollapsed: boolean }>`
  width: ${({ isCollapsed }) => (isCollapsed ? '100px' : '250px')};
  background-color: ${COLORS.GREY};
  height: 100%;
  transition: width 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: ${({ isCollapsed }) => (isCollapsed ? 'center' : 'flex-start')};
  justify-content: center;
  gap: 50px;
  border-top-right-radius: 20px;
  border-bottom-right-radius: 20px;
`

export const SidebarItem = styled.div<{
  isCollapsed: boolean
  active: boolean
}>`
  width: ${({ isCollapsed }) => (isCollapsed ? '30px' : '180px')};
  background-color: ${({ active }) => (active ? COLORS.MAIN : 'transparent')};
  color: ${({ active }) => (active ? COLORS.BLACK : COLORS.WHITE)};
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 20px;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s ease, width 0.3s ease-in-out,
    margin-left 0.3s ease-in-out;
  border-radius: 20px;
  margin-left: ${({ isCollapsed }) => (isCollapsed ? '0' : '10%')};

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: ${({ isCollapsed }) => (isCollapsed ? 'none' : 'inline-block')};
  }

  &:hover {
    background-color: ${COLORS.MAIN};
    color: ${COLORS.WHITE};
  }
`
export const HomeSvg = styled(LuHome)`
  width: 30px;
  height: 30px;
`
export const CalendarSvg = styled(LuCalendarDays)`
  width: 30px;
  height: 30px;
`

export const ListSvg = styled(LuListTodo)`
  width: 30px;
  height: 30px;
`

export const ShopSvg = styled(LuShoppingBag)`
  width: 30px;
  height: 30px;
`
export const GameSvg = styled(LuGamepad2)`
  width: 30px;
  height: 30px;
`

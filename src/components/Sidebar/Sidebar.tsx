import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  CalendarSvg,
  Container,
  GameSvg,
  HomeSvg,
  ListSvg,
  ShopSvg,
  SidebarItem,
  Wrapper,
} from './Sidebar.styles'

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(true)
  const location = useLocation()
  const navigate = useNavigate()

  const toggleCollapse = (collapsed: boolean) => () => setIsCollapsed(collapsed)

  const handleNavigation = (path: string) => () => navigate(path)

  const sidebarItems = [
    { icon: <HomeSvg />, label: 'Home', path: '/home' },
    { icon: <CalendarSvg />, label: 'Calendar', path: '/calendar' },
    { icon: <ListSvg />, label: 'Task manager', path: '/task-manager' },
    { icon: <ShopSvg />, label: 'Shop', path: '/shop' },
    { icon: <GameSvg />, label: 'Games', path: '/games' },
  ]

  return (
    <Wrapper>
      <Container
        isCollapsed={isCollapsed}
        onMouseEnter={toggleCollapse(false)}
        onMouseLeave={toggleCollapse(true)}
      >
        {sidebarItems.map((item, index) => {
          const isActive = location.pathname.startsWith(item.path)

          return (
            <SidebarItem
              key={index}
              isCollapsed={isCollapsed}
              active={isActive}
              onClick={handleNavigation(item.path)}
            >
              {item.icon}
              <span>{item.label}</span>
            </SidebarItem>
          )
        })}
      </Container>
    </Wrapper>
  )
}

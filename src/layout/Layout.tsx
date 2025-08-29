import React from 'react'
import { Outlet } from 'react-router'
import styled from 'styled-components'

import { ScrollToTop } from '../components/ScrollToTop/ScrollToTop'
import { Header } from '../components/Header'
import { Sidebar } from '../components/Sidebar'
import { Flexbox } from '../components/Flexbox'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`

export const Layout: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Flexbox>
        <Sidebar />
        <Wrapper>
          <Header />
          <Outlet />
        </Wrapper>
      </Flexbox>
    </>
  )
}

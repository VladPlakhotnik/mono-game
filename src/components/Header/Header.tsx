import React from 'react'
import { Beta, Container, Logo, LogoBox } from './Header.styles'
import { Profile } from '../Profile'

import profileImg from '../../assets/img/profile.jpg'
import { Flexbox } from '../Flexbox'
import { Notifications } from '../Notifications'

export const Header: React.FC = () => {
  return (
    <Container>
      <LogoBox>
        <Logo>MONOHP</Logo>
        <Beta>BETA</Beta>
      </LogoBox>
      <Flexbox align='center' gap='40px'>
        <Notifications />
        <Profile
          avatarUrl={profileImg}
          name='52Bratan'
          balance={{ diamond: 10, coin: 2000 }}
        />
      </Flexbox>
    </Container>
  )
}

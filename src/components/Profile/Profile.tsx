import React, { useRef, useState } from 'react'
import { IoIosLogOut } from 'react-icons/io'
import { CiSettings } from 'react-icons/ci'
import { CgProfile } from 'react-icons/cg'
import {
  Avatar,
  Box,
  Coin,
  Container,
  Balance,
  Name,
  ProfileInfo,
  SettingItem,
  Currency,
} from './Profile.styles'

import coinImg from '../../assets/svg/coin.svg'
import diamondImg from '../../assets/img/diamond.png'
import { Modal } from '../Modal'
import { useModalManager } from '../../atom/modalState'

interface ProfileProps {
  avatarUrl: string
  name: string
  balance: { diamond: number; coin: number }
}

export const Profile: React.FC<ProfileProps> = ({
  avatarUrl,
  name,
  balance,
}) => {
  const { isModalOpen, handleModal } = useModalManager()

  return (
    <>
      <Container onClick={() => handleModal('profile')}>
        <Avatar src={avatarUrl} alt={`${name}'s avatar`} />
        <ProfileInfo>
          <Name>{name}</Name>
          <Box>
            <Currency>
              <Coin src={diamondImg} />
              <Balance>{balance.diamond}</Balance>
            </Currency>
            <Currency>
              <Coin src={coinImg} />
              <Balance>{balance.coin}</Balance>
            </Currency>
          </Box>
        </ProfileInfo>
      </Container>
      <Modal isOpen={isModalOpen('profile')}>
        <SettingItem>
          <CgProfile style={{ scale: '1.5' }} />
          <p>Profile</p>
        </SettingItem>
        <SettingItem>
          <CiSettings style={{ scale: '2' }} />
          <p>Settings</p>
        </SettingItem>
        <SettingItem>
          <IoIosLogOut style={{ scale: '1.5' }} />
          <p>Log out</p>
        </SettingItem>
      </Modal>
    </>
  )
}

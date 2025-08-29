import styled from 'styled-components'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 5px 20px;
  border-radius: 10px;
  color: white;
  height: 70px;

  &:hover {
    background-color: ${COLORS.GREY};
  }
`

export const Avatar = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 3px solid ${COLORS.MAIN};
  margin-right: 10px;
`

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
`

export const Name = styled.span`
  font-weight: bold;
  font-size: ${FONT_SIZE.LARGE};
`

export const Box = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const Currency = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
`

export const Balance = styled.span`
  font-size: 12px;
  color: ${COLORS.WHITE};
`

export const Coin = styled.img`
  width: 15px;
  height: 15px;
`

export const SettingItem = styled.div`
  cursor: pointer;
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 20px;
  margin-left: 20px;

  p {
    font-size: ${FONT_SIZE.LARGE};
  }

  img {
    scale: 2;
  }
`

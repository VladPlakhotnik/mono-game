import styled from 'styled-components'
import { FONT_SIZE } from '../../styles/theme'

export const CardContainer = styled.div`
  width: 350px;
  height: 200px;
  background: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: white;
  position: relative;
  overflow: hidden;
`

export const ContentWrapper = styled.div`
  position: relative;
  z-index: 3;
`

export const Title = styled.div`
  font-size: 12px;
  opacity: 0.7;
  font-weight: 400;
`

export const BalanceText = styled.div`
  font-size: 28px;
  font-weight: bold;
  margin-top: 5px;
  line-height: 1.2;
`

export const Footer = styled.div`
  display: flex;
  font-size: ${FONT_SIZE.XLARGE};
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  padding: 10px;
  border-radius: 15px;
  font-size: 14px;
  z-index: 3;
`

export const CoinIcon = styled.div`
  display: flex;
  align-items: center;
  color: white;

  span {
    margin-left: 5px;
  }
`

export const DiamondIcon = styled.div`
  display: flex;
  align-items: center;
  color: white;

  span {
    margin-left: 5px;
  }
`

export const Icon = styled.span`
  font-size: 20px;
`

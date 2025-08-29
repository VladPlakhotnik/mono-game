import React from 'react'
import {
  CardContainer,
  ContentWrapper,
  Title,
  BalanceText,
  Footer,
} from './BalanceCard.styles'

interface BalanceCardProps {
  coinBalance: number
  diamondBalance: number
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  coinBalance,
  diamondBalance,
}) => {
  return (
    <CardContainer>
      <ContentWrapper>
        <Title>Coin & Diamond Balance</Title>
        <BalanceText>🪙 {coinBalance}</BalanceText>
        <BalanceText>💎 {diamondBalance}</BalanceText>
      </ContentWrapper>
      <Footer>
        <span>3214 4321 4324 4324</span>
      </Footer>
    </CardContainer>
  )
}

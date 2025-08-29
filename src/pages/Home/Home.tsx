import React from 'react'
import { Box, Container } from './Home.styles'
import { BalanceCard } from '../../components/BalanceCard'
import { SquareCanvas } from '../../components/SquareCanvas'

export const Home: React.FC = () => {
  return (
    <Container>
      <Box>
        <BalanceCard coinBalance={2000} diamondBalance={20} />
        <SquareCanvas />
      </Box>
    </Container>
  )
}

import React from 'react'
import { Box, Container, Title } from './Shop.styles'
import { PreviewProduct } from '../../components/PreviewProduct'

import itemImg from '../../assets/img/item.png'
import item2Img from '../../assets/img/item2.png'
import item3Img from '../../assets/img/item3.png'

export const Shop: React.FC = () => {
  const data = [
    {
      image: itemImg,
      title: 'string',
      description: 'string',
      price: 200,
      type: 'coin',
    },
    {
      image: item2Img,
      title: 'string',
      description: 'string',
      price: 2,
      type: 'diamond',
    },
    {
      image: item3Img,
      title: 'string',
      description: 'string',
      price: 100,
      type: 'coin',
    },
  ]

  return (
    <Container>
      <Title>Shop</Title>
      <Box>
        {data.map(product => (
          <PreviewProduct {...product} />
        ))}
      </Box>
    </Container>
  )
}

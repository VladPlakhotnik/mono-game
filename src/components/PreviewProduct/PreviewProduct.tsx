import React from 'react'
import {
  Box,
  Button,
  Container,
  Content,
  Description,
  Footer,
  ImageContainer,
  Price,
  PriceSection,
  Svg,
  Title,
} from './PreviewProduct.styles'

import coinImg from '../../assets/svg/coin.svg'
import diamondImg from '../../assets/img/diamond.png'

interface PreviewProductProps {
  image: string
  title: string
  description: string
  price: number
  type: string
}

export const PreviewProduct: React.FC<PreviewProductProps> = ({
  image,
  title,
  description,
  price,
  type,
}) => {
  const handleOpenProduct = () => {}

  return (
    <Container>
      <ImageContainer>
        <img src={image} alt={title} />
      </ImageContainer>
      <Content>
        <Title>{title}</Title>
        <Description>{description}</Description>
        <Footer>
          <Price>Price</Price>
          <PriceSection>
            <Box>
              <Svg src={type === 'coin' ? coinImg : diamondImg} />
              <p>{price.toLocaleString()}</p>
            </Box>

            <Button onClick={handleOpenProduct}>View</Button>
          </PriceSection>
        </Footer>
      </Content>
    </Container>
  )
}

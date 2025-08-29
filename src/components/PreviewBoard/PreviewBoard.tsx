import React from 'react'
import { useNavigate } from 'react-router-dom'
import { BackgroundImage, Container, Title } from './PreviewBoard.styles'

interface PreviewBoardProps {
  title: string
  image: string
  link: string
}

export const PreviewBoard: React.FC<PreviewBoardProps> = ({
  title,
  image,
  link,
}) => {
  const navigate = useNavigate()

  const handleNavigation = () => navigate(link)

  return (
    <Container onClick={handleNavigation}>
      <BackgroundImage image={image} />
      <Title>{title}</Title>
    </Container>
  )
}

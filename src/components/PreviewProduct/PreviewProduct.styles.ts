import styled from 'styled-components'
import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  background-color: #1c1c1c;
  border-radius: 12px;
  padding: 16px;
  width: 350px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
`

export const ImageContainer = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  border-radius: 12px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Content = styled.div`
  margin-top: 16px;
`

export const Title = styled.h2`
  font-size: 20px;
  color: #fff;
  margin-bottom: 8px;
`

export const Description = styled.p`
  color: #b3b3b3;
  font-size: 14px;
  margin-bottom: 16px;
`

export const PriceSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 24px;
  color: #fff;
`
export const Price = styled.p``
export const Box = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const Svg = styled.img`
  width: 20px;
  height: 20px;
`

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
`

export const Button = styled.button`
  background-color: ${COLORS.MAIN};
  color: #fff;
  padding: 15px 35px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

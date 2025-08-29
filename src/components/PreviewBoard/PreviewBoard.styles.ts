import styled from 'styled-components'
import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  width: 300px;
  height: 200px;
  background-color: ${COLORS.GREY};
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const BackgroundImage = styled.div<{ image: string }>`
  width: 100%;
  height: 100%;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  filter: brightness(0.7);
`

export const Title = styled.h3`
  position: relative;
  bottom: 50px;
  left: 30px;
  margin: 0;
  color: ${COLORS.WHITE};
  font-size: 1.5rem;
  font-weight: bold;
  z-index: 2;
`

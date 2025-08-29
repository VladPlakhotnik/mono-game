import { createGlobalStyle } from 'styled-components'
import { COLORS } from './theme'

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: "Lexend", sans-serif;
    background-color: ${COLORS.BG};
    color: ${COLORS.WHITE};
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: -.02em;
    line-height: 32px;
  }

  a {
    text-decoration: none;
    color: inherit;
    list-style: none;
    list-style-type: none;
    outline: 0;
  }

  h1, h2, h3, span {
    padding: 0;
    margin: 0;
  }

  p {
    padding: 0;
    margin: 0;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
`

export default GlobalStyle

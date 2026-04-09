import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    min-height: 100vh;
    font-family: "Poppins", "Segoe UI", sans-serif;
    color: ${({ theme }) => theme.colors.text};
    background:
      radial-gradient(circle at 8% 12%, #fff4ca 0%, transparent 35%),
      radial-gradient(circle at 90% 18%, #ffd8c4 0%, transparent 30%),
      linear-gradient(
        140deg,
        ${({ theme }) => theme.colors.backgroundTop} 0%,
        ${({ theme }) => theme.colors.backgroundBottom} 100%
      );
  }

  button,
  input {
    font: inherit;
  }

  #root {
    min-height: 100vh;
  }
`

export const theme = {
  colors: {
    backgroundTop: '#fff6d6',
    backgroundBottom: '#cce6ff',
    panel: '#ffffff',
    text: '#17213a',
    mutedText: '#546178',
    accent: '#e36d2f',
    accentDark: '#ba4e18',
    danger: '#cb2d3e',
    border: '#dae2ef',
  },
  radius: {
    medium: '12px',
    large: '18px',
  },
  spacing: {
    xs: '0.375rem',
    sm: '0.625rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  shadow: {
    panel: '0 20px 40px rgba(23, 33, 58, 0.12)',
    subtle: '0 8px 20px rgba(23, 33, 58, 0.08)',
  },
}

export type AppTheme = typeof theme

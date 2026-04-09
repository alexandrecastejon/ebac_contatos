import styled from 'styled-components'

export const AppContainer = styled.main`
  width: min(1100px, 100% - 2rem);
  margin: 2rem auto;
  padding-bottom: 2rem;
`

export const Header = styled.header`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`

export const HeaderTitle = styled.h1`
  font-family: "Space Grotesk", "Poppins", sans-serif;
  font-size: clamp(1.8rem, 1.2rem + 1.6vw, 2.8rem);
  letter-spacing: 0.03em;
`

export const HeaderSubtitle = styled.p`
  margin-top: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 1rem;
`

export const Grid = styled.section`
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.article`
  padding: ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.large};
  background-color: ${({ theme }) => theme.colors.panel};
  box-shadow: ${({ theme }) => theme.shadow.panel};
`

export const SectionTitle = styled.h2`
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 1.3rem;
`

export const ActionsRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`

type ButtonProps = {
  $variant?: 'primary' | 'secondary' | 'danger'
}

const resolveButtonBackground = (variant: ButtonProps['$variant'], isHover = false) => {
  if (variant === 'secondary') {
    return isHover ? '#f6f9ff' : '#ffffff'
  }

  if (variant === 'danger') {
    return isHover ? '#b62838' : '#cb2d3e'
  }

  return isHover ? '#ba4e18' : '#e36d2f'
}

const resolveButtonColor = (variant: ButtonProps['$variant']) => {
  if (variant === 'secondary') {
    return '#2b3b57'
  }

  return '#ffffff'
}

const resolveButtonBorder = (variant: ButtonProps['$variant']) => {
  if (variant === 'secondary') {
    return '#c9d8ee'
  }

  return 'transparent'
}

export const Button = styled.button<ButtonProps>`
  cursor: pointer;
  border: 1px solid ${({ $variant }) => resolveButtonBorder($variant)};
  color: ${({ $variant }) => resolveButtonColor($variant)};
  background-color: ${({ $variant }) => resolveButtonBackground($variant)};
  border-radius: ${({ theme }) => theme.radius.medium};
  min-height: 2.65rem;
  padding: 0 ${({ theme }) => theme.spacing.md};
  font-weight: 700;
  transition: transform 160ms ease, box-shadow 160ms ease, background-color 160ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadow.subtle};
    background-color: ${({ $variant }) => resolveButtonBackground($variant, true)};
  }

  &:active {
    transform: translateY(0);
  }
`

export const Input = styled.input`
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.medium};
  min-height: 2.8rem;
  padding: 0 ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.text};
  background-color: #fff;

  &:focus {
    outline: 2px solid rgba(227, 109, 47, 0.35);
    border-color: ${({ theme }) => theme.colors.accent};
  }
`

export const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  font-weight: 600;
  font-size: 0.95rem;
`

export const ErrorText = styled.small`
  color: ${({ theme }) => theme.colors.danger};
  min-height: 1rem;
`

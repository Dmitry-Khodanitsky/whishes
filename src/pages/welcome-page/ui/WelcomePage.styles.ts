import styled from '@emotion/styled'
import { colorPalette } from '@/shared'

export const Root = styled.div({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  maxWidth: 500,
  gap: '10rem',
})

export const Content = styled.div({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  gap: '1.4rem',
})

export const FooterText = styled.p({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  color: colorPalette.darkTheme.text.quaternary,
  textAlign: 'center',
  fontSize: '0.75rem',
  margin: 0,
})

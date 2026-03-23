import styled from '@emotion/styled'
import { colorPalette } from '@/shared/constants/themeColors'

export const Root = styled.div({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
})

export const Title = styled.h1({
  fontSize: 96,
  fontWeight: 'bold',
  textAlign: 'center',
  color: colorPalette.darkTheme.text.primary,
  margin: 0,
})

export const Subtitle = styled.p({
  fontSize: 18,
  textAlign: 'center',
  color: colorPalette.darkTheme.text.tertiary,
  margin: 0,
})

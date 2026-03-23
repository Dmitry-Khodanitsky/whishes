import type { ReactElement } from 'react'
import { css, Global } from '@emotion/react'
import normalize from 'modern-normalize/modern-normalize.css?inline'
import { colorPalette } from '@/shared'

export function GlobalStyles(): ReactElement {
  return (
    <Global
      styles={css`
        ${normalize}
        body {
          background-color: ${colorPalette.darkTheme.bg};
        }
      `}
    />
  )
}

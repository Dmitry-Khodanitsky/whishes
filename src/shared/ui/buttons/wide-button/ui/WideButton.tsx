import type { ReactElement } from 'react'
import type { IWideButtonProps } from '../model/types'
import { colorPalette } from '@/shared/constants/themeColors'
import * as S from './WideButton.styles'

export function WideButton(props: IWideButtonProps): ReactElement {
  const {
    onClick,
    label,
    bgColor = colorPalette.darkTheme.accent.primary,
    color = colorPalette.darkTheme.text.primary,
    isDisabled = false,
    variant = 'outlined',
    type = 'button',
    icon = null,
  } = props

  return (
    <S.Root
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      bgColor={bgColor}
      variant={variant}
    >
      {icon}
      <S.ButtonLabel color={color}>{label}</S.ButtonLabel>
    </S.Root>
  )
}

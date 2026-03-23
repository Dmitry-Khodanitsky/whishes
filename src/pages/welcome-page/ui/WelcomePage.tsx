import type { ReactElement } from 'react'
import { colorPalette } from '@/shared'
import { AppleIcon, AuthLayout, GoogleIcon, WideButton } from '@/shared/ui'
import { AuthTitle, Header } from '@/widgets'
import * as S from './WelcomePage.styles'

export function WelcomePage(): ReactElement {
  return (
    <AuthLayout>
      <Header />
      <S.Root>
        <AuthTitle>Делись своими желаниями с друзьями</AuthTitle>

        {/* Нижняя часть (Кнопки) */}
        <S.Content>
          <WideButton
            variant="filled"
            bgColor={colorPalette.darkTheme.text.primary}
            color={colorPalette.darkTheme.text.secondary}
            onClick={() => 'Продолжить с Apple'}
            label="Продолжить с Apple"
            icon={<AppleIcon />}
          />
          <WideButton
            variant="filled"
            bgColor={colorPalette.darkTheme.text.primary}
            color={colorPalette.darkTheme.text.secondary}
            onClick={() => 'Продолжить с Google'}
            label="Продолжить с Google"
            icon={<GoogleIcon />}
          />

          <WideButton
            variant="filled"
            bgColor={colorPalette.darkTheme.text.primary}
            color={colorPalette.darkTheme.text.secondary}
            onClick={() => 'Электронная почта'}
            label="Электронная почта"
          />
          <S.FooterText>
            Продолжая, вы соглашаетесь с условиями предоставления услуг и
            политикой конфиденциальности Wishly
          </S.FooterText>
        </S.Content>
      </S.Root>
    </AuthLayout>
  )
}

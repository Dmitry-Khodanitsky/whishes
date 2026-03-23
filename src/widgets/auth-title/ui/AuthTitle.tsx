import type { PropsWithChildren, ReactElement } from 'react'
import * as S from './AuthTitle.styles'

export function AuthTitle({ children }: PropsWithChildren): ReactElement {
  return (
    <S.Root>
      <S.Title>wishly</S.Title>
      <S.Subtitle>{children}</S.Subtitle>
    </S.Root>
  )
}

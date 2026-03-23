import type { PropsWithChildren, ReactElement } from 'react'
import * as S from './Header.styles'

export function Header({ children }: PropsWithChildren): ReactElement {
  return <S.Root>{children}</S.Root>
}

import type { ReactElement } from 'react'

export interface IWideButtonProps {
  onClick: () => void
  label: string
  bgColor?: string
  color?: string
  isDisabled?: boolean
  variant?: 'outlined' | 'filled'
  type?: 'button' | 'submit' | 'reset'
  icon?: ReactElement | null
}

export type TRootProps = Omit<IWideButtonProps, 'onClick' | 'label'>
export type TButtonLabelProps = Pick<IWideButtonProps, 'color'>

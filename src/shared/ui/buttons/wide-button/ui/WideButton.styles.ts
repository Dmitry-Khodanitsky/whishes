import type { TButtonLabelProps, TRootProps } from '../model/types'
import styled from '@emotion/styled'

export const Root = styled.button<TRootProps>(
  ({ disabled, bgColor, variant }) => ({
    display: 'flex',
    flexDirection: 'row',
    gap: '1em',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: 500,
    height: '4rem',
    padding: '1rem 0',
    borderRadius: '1.5rem',
    backgroundColor: variant === 'outlined' ? 'transparent' : bgColor,
    opacity: disabled ? 0.5 : 1,
    border: `${variant === 'outlined' ? 1 : 0}px solid ${bgColor}`,
    transition: 'transform 0.1s ease',

    '&:hover': {
      transform: disabled ? 'none' : 'scale(1.02)',
      opacity: disabled ? 0.5 : 0.9,
    },

    '&:active': {
      transform: disabled ? 'none' : 'scale(0.98)',
    },
    '&:focus-visible': {
      boxShadow: `0 0 0 3px ${bgColor}44`,
    },
  }),
)

export const ButtonLabel = styled.p<TButtonLabelProps>(({ color }) => ({
  color,
  fontWeight: '700',
  fontSize: '1rem',
}))

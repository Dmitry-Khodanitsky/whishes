import type { ReactElement } from 'react'
import { WelcomePage } from '@/pages/welcome-page'
import { GlobalStyles } from './global-styles/GlobalStyles'

function App(): ReactElement {
  return (
    <>
      <GlobalStyles />
      <WelcomePage />
    </>
  )
}

export default App

import { css, Global } from '@emotion/react'

const globalStyles = css({
  '*, *::before, *::after': {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
  },
})

const container = css({
  width: '100vw',
  height: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
})

function App(): React.ReactElement {
  return (
    <>
      <Global styles={globalStyles} />
      <div css={container}>
        <h1>Скоро тут что-то будет</h1>
      </div>
    </>
  )
}

export default App

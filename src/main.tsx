import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { App } from './App'
import { theme } from './theme/theme'

const rootElement = document.getElementById('root')

// index.html の書き換えミスに気づけるよう、原因が分かるメッセージで止める
if (!rootElement) {
  throw new Error('id="root" の要素が index.html に見つかりません')
}

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      {/* ブラウザーごとの標準スタイルの差をなくす */}
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)

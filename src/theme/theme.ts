import { createTheme } from '@mui/material/styles'
import { brown, green } from '@mui/material/colors'

// 色やフォントを画面ごとに書かずに済むよう、見た目の基準をここに集約する
export const theme = createTheme({
  palette: {
    // 畑の「畝」にちなんで、葉の緑と土の茶色を基調にする
    primary: { main: green[800] },
    secondary: { main: brown[500] },
  },
  typography: {
    // MUI 標準の Roboto は日本語を含まないため、日本語フォントを指定する
    fontFamily: [
      '"Noto Sans JP"',
      '"Yu Gothic UI"',
      '"Hiragino Sans"',
      'Meiryo',
      'sans-serif',
    ].join(','),
  },
})

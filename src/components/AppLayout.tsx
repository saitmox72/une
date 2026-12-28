import type { ReactNode } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import type { MenuId } from '../types/menu'
import { SideMenu } from './SideMenu'

type AppLayoutProps = {
  selectedId: MenuId
  onSelectMenu: (id: MenuId) => void
  children: ReactNode
}

// Drawer の外枠と中身の両方に同じ幅を指定する必要があるため、定数にする
const SIDE_MENU_WIDTH = 240

export function AppLayout({
  selectedId,
  onSelectMenu,
  children,
}: AppLayoutProps) {
  return (
    <Box sx={{ display: 'flex' }}>
      {/* 標準では Drawer がヘッダーより手前に出るため、重なり順を上げる */}
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <Typography variant="h6" component="div">
            Une
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        component="nav"
        aria-label="メインメニュー"
        variant="permanent"
        sx={{
          width: SIDE_MENU_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: SIDE_MENU_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        {/* 固定ヘッダーの裏に隠れないよう、同じ高さの空の Toolbar を置く */}
        <Toolbar />
        <SideMenu selectedId={selectedId} onSelect={onSelectMenu} />
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  )
}

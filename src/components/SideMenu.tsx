import type { ReactNode } from 'react'
import DashboardIcon from '@mui/icons-material/Dashboard'
import InventoryIcon from '@mui/icons-material/Inventory'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import MoveToInboxIcon from '@mui/icons-material/MoveToInbox'
import OutboxIcon from '@mui/icons-material/Outbox'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import { MENU_ITEMS, type MenuId } from '../types/menu'

type SideMenuProps = {
  selectedId: MenuId
  onSelect: (id: MenuId) => void
}

// Record にしておくと、メニューを増やしたときにアイコンの指定漏れが型エラーになる
const MENU_ICONS: Record<MenuId, ReactNode> = {
  dashboard: <DashboardIcon />,
  orders: <ShoppingCartIcon />,
  receipts: <MoveToInboxIcon />,
  stocks: <InventoryIcon />,
  shipments: <OutboxIcon />,
  deliveries: <LocalShippingIcon />,
}

export function SideMenu({ selectedId, onSelect }: SideMenuProps) {
  return (
    <List>
      {MENU_ITEMS.map((item) => {
        const isSelected = item.id === selectedId

        return (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              selected={isSelected}
              // 色の違いだけでは伝わらない利用者（読み上げソフトなど）にも現在地を伝える
              aria-current={isSelected ? 'page' : undefined}
              onClick={() => onSelect(item.id)}
            >
              <ListItemIcon>{MENU_ICONS[item.id]}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        )
      })}
    </List>
  )
}

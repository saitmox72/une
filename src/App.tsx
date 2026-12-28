import { useState } from 'react'
import { AppLayout } from './components/AppLayout'
import { UnderConstruction } from './components/UnderConstruction'
import { MENU_ITEMS, type MenuId } from './types/menu'

export function App() {
  // 全画面が「準備中」の間は URL を分ける利点が小さいため、ルーターを使わず state で切り替える
  const [selectedId, setSelectedId] = useState<MenuId>('dashboard')
  const selectedItem = MENU_ITEMS.find((item) => item.id === selectedId)

  return (
    <AppLayout selectedId={selectedId} onSelectMenu={setSelectedId}>
      {selectedItem && <UnderConstruction title={selectedItem.label} />}
    </AppLayout>
  )
}

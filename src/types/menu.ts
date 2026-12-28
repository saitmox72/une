// メニューの追加漏れを型チェックで検出できるよう、この一覧から MenuId 型を作る
export const MENU_ITEMS = [
  { id: 'dashboard', label: 'ダッシュボード' },
  { id: 'orders', label: '発注' },
  { id: 'receipts', label: '入荷' },
  { id: 'stocks', label: '在庫' },
  { id: 'shipments', label: '出荷' },
  { id: 'deliveries', label: '配送' },
] as const

export type MenuItem = (typeof MENU_ITEMS)[number]

export type MenuId = MenuItem['id']

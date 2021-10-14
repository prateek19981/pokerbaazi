export interface TransactionsProps {
  onPressRCBIcon: () => void
  onPressCommissionIcon: () => void
  tabChange: (tabName) => void
  activeTab: string
  setActiveTab: (tab) => void
}

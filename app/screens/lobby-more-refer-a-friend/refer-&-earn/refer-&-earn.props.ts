export interface ReferAndEarnProps {
  tabChange: (tabName) => void
  setActiveTab: (tab) => void
  onPressRCBIcon: () => void
  onPressCommissionIcon: () => void
  onPressGameplayBonusIcon: () => void
  onPressBonusInfoIcon: () => void
  activeTab: string
}

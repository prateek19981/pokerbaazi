export interface ReferAndEarnProps {
  openEarnMoreModal: () => void
  tabChange: (tabName) => void
  onShare: (trackEvent:boolean) => void
  setActiveTab: (tab) => void
  onPressRCBIcon: () => void
  onPressCommissionIcon: () => void
  onPressGameplayBonusIcon: () => void
  activeTab: string
  isRefreshing: boolean
  setRefreshing: (value) => void
  isRAFLoader: boolean
  setIsRAFLoader: any
  onRefresh: any
}

export interface FriendsInvitedProps {
  tabChange: (tabName) => void
  activeTab: string
  isRefreshing: boolean
  setRefreshing: (value) => void
  isRAFLoader: boolean
  setIsRAFLoader: any
  onShare: ()=> void
  setActiveTab: (tab) => void
  onRefresh: any
}

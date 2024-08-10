export interface TourneysListProps {
  tourneyList?: any
  registeredTourneyList?: any
  lobbyType?: number
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean,
  banners?: any[]
  listType: string
  onScrollListener?: FunctionType
  tabFocused: boolean
  isSearchFilterEnabled?: boolean
  onlyCompleted?: boolean
  showSpecialHighlights?: boolean
}

export interface TourneysListProps {
  tourneyList?: TourneyType[]
  registeredTourneyList?: TourneyType[]
  lobbyType?: number
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean
  banners?: ObjectType[]
  listType: string
  onScrollListener?: FunctionType
  tabFocused: boolean
  isSearchFilterEnabled?: boolean
  onlyCompleted?: boolean
  showSpecialHighlights?: boolean
  isNewListing?: boolean
  isTicketOtherList?: boolean
}

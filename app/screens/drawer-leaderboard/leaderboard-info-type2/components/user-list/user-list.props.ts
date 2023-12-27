export interface ListItemProps {
  index: number
  username: string
  rank: number
  points: number
  prize: string
  isPodium: boolean
  isCurrentUser: boolean
  highlightCurrentUser?: boolean
  showEmptyComponentInList: boolean
  onPress?: FunctionType
}

export interface UserListProps {
  gameType: string
  promotionType: string
  isActive: boolean
  leaderboardTypeDetails: any
  selectedCashPromotion: any
  stakesGroup: string
  gameFormat: string
  groupId: any
  overrideParams: any
  closeModal: () => void
}

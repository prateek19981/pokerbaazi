export interface ListItemProps {
  index: number
  username: string
  rank: number
  points: number
  prize: string
  isPodium: boolean
  isCurrentUser: boolean
  showEmptyComponentInList: boolean
  onPress?: FunctionType
}

export interface UserListProps {
  floatView: boolean
  setFloatView: (value: boolean) => void
  gameType: string
  promotionType: string
  isActive: boolean
  leaderBoardFinished: boolean
  startingIn: string
  leaderboardTypeDetails: any
  selectedCashPromotion: any
  stakesGroup: string
  gameFormat: string
  isIntervalActive: boolean
  isAfterStartTime: boolean
  goBackRoute: string
  groupId: string
  selectedPromotionIndex: number
  overrideParams: any
}

export interface ListItemProps {
  index: number
  gameType: string
  username: string
  rank: number
  points: number
  prize: string
  showEmptyComponentInList: boolean
}

export interface UserListProps {
  floatView: boolean
  setFloatView: (value: boolean) => void
  gameType: string
  isActive: boolean
  leaderBoardFinished: boolean
  startingIn: string
  leaderboardTypeDetails: any
}

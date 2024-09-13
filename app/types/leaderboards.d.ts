type LeaderboardDataType = {
  leaderboardId: string
  groupId: number
  userRank: number
  paidPlaces: number
  createdAt: number
  endDate: number
  startDate: number
  promotionName: string
  success: boolean
  points: number
  timestamp: number
  userId: number
  rankJump: boolean
  payJump: boolean
  rankJumpCoins: number
  startTime: number
  endTime: number
  bigBlind?: number
  tournamentTypeId?: number
  miniGameTypeId?: number
  stakesGroup?: string
  leaderboardDate: string
  isAfterStartTime?: boolean
  filterType?: string
  userCoins?: number
} | null

type LeaderboardUserType = {
  userId: number
  username: string
  prize: number
  rank: number
  coins?: number
  rankUp?: boolean
  rankDown?: boolean
  index?: number
  avatarDetails?: {
    avatarImg: string
    activeAvatar: string
    avatarExternalImage: string
  }
}

type LeaderboardEventDataType = {
  winners_list: ObjectType[]
  big_blinds: number[]
  mini_game_type_ids: number[]
  user_id: number
  leaderboard_group_id: number
  leaderboard_id: number
  rank: number
  paid_places: number
  created_at: number
  end_date: number
  start_date: number
  promotion_name: string
  points: number
  timestamp: number
  start_date: number
  end_date: number
} | null

enum PRIZE_TYPES {
  RCB = 'rcb',
  RCC = 'rcc',
  TOURNAMENT = 'tournament',
  COMMISSION = 'commission'
}

type MilestonePrizesType = {
  type: PRIZE_TYPES
  value: string
  tournamentName?: string
  startDate?: string
}

type MilestoneType = {
  hands: number
  coins: number
  milestoneId: number
  prizes: Array<MilestonePrizesType>
}

type ActiveTargetDataType = {
  expireOn: string
  milestones: Array<MilestoneType>
  targetId: number
  targetName: string
  totalCoinsConsumed: number
  totalCoinsEarned: number
}

type HomeScreenTileDataType = {
  expireOn: string
  milestones: Array<MilestoneType>
  activeMilestone: object
  targetId: number
  totalCoinsConsumed: number
  totalCoinsEarned: number
  totalEligibleCoins: number
}
export type PtActiveTargetItemType = {
  gameTypes: [{
    minigameTypeId: number
    minigameTypeName: string
  }]
  stakes: string
  ofpPoints: string
  gameFormat: string
  targetId: string
  targetName: string
  totalPrize: {
    ticketAmount: number
    cashback: number
  }
  isWithdrawStreakEnabled: boolean
  fromDate: string
  toDate: string
  creationDate: string
  claimableRewardCount: number
  isMulticlaimable: {
    cashback: boolean
    ticket: boolean
  }
  totalCoinsEarned: number
  totalCoinsConsumed: number
  totalHandsPlayed: number
  totalHandsConsumed: number
  activeMilestone: MilestoneType
  activeRewards: MilestoneType[]
  hasEarnedCoinsAndHands?: boolean
}
type PTRewardItemType = {
  milestoneId: string
  hands: number
  coins: number
  prizes: []
  isMegaReward: boolean
  isMultiClaimAllowed: boolean
  isClaimable: boolean
  claimCount: number
}

type PTPrizeType = {
  type: string
  value: number
  tournamentName?: string
  tournamentStartDate?: string
}

type TargetDetailsMapType = {
  isSeen: false
}

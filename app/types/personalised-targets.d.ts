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
  coins: number,
  milestoneId: number
  prizes: Array<MilestonePrizesType>
}

type ActiveTargetDataType = {
  expireOn: string
  milestones: Array<MilestoneType>,
  targetId: number,
  targetName: string,
  totalCoinsConsumed: number,
  totalCoinsEarned: number
}

type HomeScreenTileDataType = {
  expireOn: string,
  milestones: Array<MilestoneType>,
  activeMilestone: object,
  targetId: number,
  totalCoinsConsumed: number,
  totalCoinsEarned: number,
  totalEligibleCoins: number
}

export type MilestoneType = {
    coins: number,
    milestoneId: number
    prizes: Array<MilestonePrizesType>
}

export type MilestonePrizesType = {
    type: PRIZE_TYPES
    value: string
    tournamentName?: string
    startDate?: string
}

export enum PRIZE_TYPES {
    RCB = 'rcb',
    RCC = 'rcc',
    TOURNAMENT = 'tournament',
    COMMISSION = 'commission'
}

export type ActiveTargetDataType = {
    expireOn: string
    milestones: Array<MilestoneType>,
    targetId: number,
    targetName: string,
    totalCoinsConsumed: number,
    totalCoinsEarned: number
}

export type HomeScreenTileDataType = {
    expireOn: string,
    milestones: Array<MilestoneType>,
    activeMilestone: object,
    targetId: number,
    totalCoinsConsumed: number,
    totalCoinsEarned: number,
    totalEligibleCoins: number
}

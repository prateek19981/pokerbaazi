export type MilestoneType = {
    coins: number,
    milestoneId: number
    prizes: MilestonePrizesType
}

export type MilestonePrizesType = {
    rcb?: number
    tournament?: string
    rcc?: number
    commission?: number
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

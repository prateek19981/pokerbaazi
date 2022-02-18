export type BonusOverviewType = {
  expiringOn: string,
  expiredBonus: number,
  unlockedBonus: number,
  eligibleBonus: number,
  lockedBonus: number
}

export type LedgerItemType = {
  gameType: string,
  blinds: string,
  buyIn: number,
  unlockedBonus: number,
  date: string
}

export enum BONUS_STATUS {
  LOCKED = 'locked',
  CODE_EXPIRED = 'codeExpired',
  BONUS_CLAIMED = 'bonusClaimed'
}


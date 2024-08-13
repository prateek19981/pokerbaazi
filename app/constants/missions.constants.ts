export const defaultCashGameTableConfig = {
  coinType: 1,
  bigBlind: 1,
  miniGamesTypeId: 1,
  tournamentTypeId: 6
}

export enum MISSIONS_TASK_TYPES {
  GAME = 'game',
  DEPOSIT = 'deposit',
  WITHDRAW = 'withdraw',
  KYC = 'kyc',
  BIRTHDAY =  'birthday',
}

export enum MISSIONS_GAME_TYPES {
  CASH = 'cash',
  TOURNAMENT = 'tournament',
  SNG = 'sng',
  PRACTICE = 'practice'
}

export enum MISSIONS_REWARD_TYPES {
  RCC = 'rcc',
  RCB = 'rcb',
}

export enum MISSIONS_NAVIGATION_TYPES {
  TABLE = 'table',
  SCREEN = 'screen'
}

export enum MISSIONS_TABLE_CARD_TYPES {
  CONGRATS = 'congrats',
  PROGRESS = 'progress'
}

export const MissionsGameTableTimerShimmerColors = ['#1d2532', '#373a3d', '#1d2532']
export const MissionsTaskCardTimerShimmerColors = ['#fff', 'rgba(242, 118, 24, 0.2)', '#fff']

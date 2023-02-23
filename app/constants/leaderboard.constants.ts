export enum LeaderboardGameType {
  TournamentLeaderboard = 'tournament',
  CashLeaderboard = 'cash',
}

export const STAKE_TYPES = {
  MICRO: 'micro',
  LOW: 'low',
  MID: 'mid',
  HIGH: 'high',
}

export const STAKES_COLOR_CONFIG = {
  micro: { gradient: ['#000000', '#CE3E10'], backgroundColor: '#680E0E' },
  low: { gradient: ['#2A80DF', '#073DA1'], backgroundColor: '#0D346C' },
  mid: { gradient: ['#621EAA', '#8026E0', '#311381'], backgroundColor: '#220855' },
  high: { gradient: ['#B56700', '#FFD97A'], backgroundColor: '#3C2302' },
}

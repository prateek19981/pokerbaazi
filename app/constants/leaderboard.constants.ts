import { colors } from '@theme'

export enum LeaderboardGameType {
  TournamentLeaderboard = 'tournament',
  CashLeaderboard = 'cash',
}

export const STAKE_TYPES = {
  MICRO: 'micro',
  LOW: 'low',
  MID: 'mid',
  HIGH: 'high'
}

// export const STAKE_TYPES_CONFIG = [
//   {
//     name: STAKE_TYPES.MICRO,
//     label: 'Micro',
//     stake: 'Stakes-5/2,5/10',
//     borderColor: colors.palette.redE10,
//     gradient: [colors.palette.blackT90, colors.palette.redE10],
//     image: 'image_profit_micro',
//   },
//   {
//     name: STAKE_TYPES.LOW,
//     label: 'Low',
//     stake: 'Stakes-10/25,25/50',
//     borderColor: colors.palette.blueDA1,
//     gradient: [colors.palette.blueDA1, colors.palette.blue0DF],
//     image: 'image_profit_low',
//   },
//   {
//     name: STAKE_TYPES.MID,
//     label: 'Mid',
//     stake: 'Stakes-50/100,100/200',
//     borderColor: colors.palette.purple6E0,
//     gradient: [colors.palette.purple381, colors.palette.purple6E0, colors.palette.purpleEAA],
//     image: 'image_profit_mid',
//   },
//   {
//     name: STAKE_TYPES.HIGH,
//     label: 'High',
//     stake: 'Stakes-250/100',
//     borderColor: colors.palette.yellow700,
//     gradient: [colors.palette.yellow700, colors.palette.yellow97A, colors.palette.yellow700],
//     image: 'image_profit_high',
//   },
// ]

export const STAKES_IMAGE_BACKGROUND = {
  micro: { winnerBackground: 'image_micro_stake_background', rankBackground: 'image_user_rank_winning_micro', backgroundContainer: 'micro-stake-container' },
  low: { winnerBackground: 'image_low_stake_background', rankBackground: 'image_user_rank_winning_low', backgroundContainer: 'low-stake-container' },
  mid: { winnerBackground: 'image_mid_stake_background', rankBackground: 'image_user_rank_winning_mid', backgroundContainer: 'mid-stake-container' },
  high: { winnerBackground: 'image_high_stake_background', rankBackground: 'image_user_rank_winning_high', backgroundContainer: 'high-stake-container' }
}

export const STAKES_COLOR_CONFIG = {
  micro: { gradient: ['#000000', '#CE3E10'], backgroundColor: '#680E0E' },
  low: { gradient: ['#2A80DF', '#073DA1'], backgroundColor: '#0D346C' },
  mid: { gradient: ['#621EAA', '#8026E0', '#311381'], backgroundColor: '#220855' },
  high: { gradient: ['#B56700', '#FFD97A'], backgroundColor: '#3C2302' },
}

export const LEADERBOARD_INFO_COLOR_CONFIG = {
  micro: { gradient: ['#000000', '#CE3E10'], containerBack: colors.palette.brownA00, infoBack: '#680E0E', dateContainer: colors.palette.red606, timeContainer: colors.palette.red306, userContainer: colors.palette.red200, userListRankContainer: colors.palette.redD08, userRankGradient: [colors.palette.red615, `${colors.palette.grey050}`] },
  low: { gradient: ['#2A80DF', '#073DA1'], containerBack: colors.palette.purple26B, infoBack: '#0D346C', dateContainer: colors.palette.blue439, timeContainer: colors.palette.purpleC26, userContainer: colors.palette.blue753, userListRankContainer: colors.palette.blue369, userRankGradient: [colors.palette.blue3CE, `${colors.palette.grey050}`] },
  mid: { gradient: ['#621EAA', '#8026E0', '#311381'], containerBack: colors.palette.purple92F, infoBack: colors.palette.purple26B, dateContainer: colors.palette.blue439, timeContainer: colors.palette.purpleC26, userContainer: colors.palette.purple653, userListRankContainer: colors.palette.purple969, userRankGradient: [colors.palette.purpleBA, `${colors.palette.grey050}`] },
  high: { gradient: ['#B56700', '#FFD97A'], containerBack: colors.palette.brownA00, infoBack: '#3C2302', dateContainer: colors.palette.yellowA04, timeContainer: colors.palette.yellow302, userContainer: colors.palette.yellow500, userListRankContainer: colors.palette.yellowF08, userRankGradient: [colors.palette.yellow700, `${colors.palette.grey050}`] },
}

import { colors } from '@theme'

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

export const STAKES_COLOR_CONFIG = {
  micro: { gradient: ['#000000', '#CE3E10'], backgroundColor: '#680E0E' },
  low: { gradient: ['#2A80DF', '#073DA1'], backgroundColor: '#0D346C' },
  mid: { gradient: ['#621EAA', '#8026E0', '#311381'], backgroundColor: '#220855' },
  high: { gradient: ['#B56700', '#FFD97A'], backgroundColor: '#3C2302' },
}

export const LEADERBOARD_INFO_COLOR_CONFIG = {
  micro: { gradient: ['#000000', '#CE3E10'], containerBack: colors.palette.purple26B, infoBack: '#680E0E', headerBack: colors.palette.purple832 },
  low: { gradient: ['#2A80DF', '#073DA1'], containerBack: colors.palette.purple26B, infoBack: '#0D346C', headerBack: colors.palette.purple832 },
  mid: { gradient: ['#621EAA', '#8026E0', '#311381'], containerBack: colors.palette.purple832, infoBack: colors.palette.purple26B, headerBack: colors.palette.purple832 },
  high: { gradient: ['#B56700', '#FFD97A'], containerBack: colors.palette.purple26B, infoBack: '#3C2302', headerBack: colors.palette.purple832 },
}

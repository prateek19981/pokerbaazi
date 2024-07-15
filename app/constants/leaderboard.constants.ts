import { colors } from '@theme'
import { images } from '@utils'

export enum LeaderboardGameType {
  TournamentLeaderboard = 'tournament',
  CashLeaderboard = 'cash',
}

export const STAKE_TYPES = {
  NANO: 'nano',
  MICRO: 'micro',
  LOW: 'low',
  MID: 'mid',
  HIGH: 'high',
  VIP: 'vip',
}

export const TEXAS_STAKE_GROUPS = {
  [STAKE_TYPES.NANO]: ["0.5/1", "1/2"],
  [STAKE_TYPES.MICRO]: ["2/5", "5/10"],
  [STAKE_TYPES.LOW]: ["10/25", "25/50"],
  [STAKE_TYPES.MID]: ["50/100", "100/200"],
  [STAKE_TYPES.HIGH]: ["250/500"],
  [STAKE_TYPES.VIP]: ["500/1k"],
}

export const PLO_STAKE_GROUPS = {
  [STAKE_TYPES.NANO]: ["0.5/1", "1/2"],
  [STAKE_TYPES.MICRO]: ["2/5", "5/10"],
  [STAKE_TYPES.LOW]: ["10/25", "25/50"],
  [STAKE_TYPES.MID]: ["50/100", "100/200"],
  [STAKE_TYPES.HIGH]: ["250/500"],
  [STAKE_TYPES.VIP]: ["500/1k", "1k/2k"],
}

export enum GAME_VARIANT {
  texas = `HOLD'EM`,
  plo = 'PLO',
}

export const LEADERBOARD_RANK_TOOLTIP =
  'Users earn Coins by participating in Cash Game hands where the Operator charges a commission for game services.'

export const STAKES_IMAGE_BACKGROUND = {
  nano: {
    winnerBackground: 'image_nano_stake_background',
    rankBackground: 'image_user_rank_winning_nano',
    backgroundContainer: 'nano-stake-container',
  },
  micro: {
    winnerBackground: 'image_micro_stake_background',
    rankBackground: 'image_user_rank_winning_micro',
    backgroundContainer: 'micro-stake-container',
  },
  low: {
    winnerBackground: 'image_low_stake_background',
    rankBackground: 'image_user_rank_winning_low',
    backgroundContainer: 'low-stake-container',
  },
  mid: {
    winnerBackground: 'image_mid_stake_background',
    rankBackground: 'image_user_rank_winning_mid',
    backgroundContainer: 'mid-stake-container',
  },
  high: {
    winnerBackground: 'image_high_stake_background',
    rankBackground: 'image_user_rank_winning_high',
    backgroundContainer: 'high-stake-container',
  },
  vip: {
    winnerBackground: 'image_vip_stake_background',
    rankBackground: 'image_user_rank_winning_high',
    backgroundContainer: 'vip-stake-container',
  },
}

export const STAKES_COLOR_CONFIG = {
  nano: {
    gradient: ['#000000', '#CE3E10'],
    backgroundColor: colors.palette.lightBlue,
    dark: colors.palette.lightBlue + '70',
    listDivider: colors.palette.grey331,
    primaryColor: colors.palette.lightBlue
  },
  micro: {
    gradient: ['#000000', '#CE3E10'],
    backgroundColor: colors.palette.redE0E,
    dark: colors.palette.red303 + '70',
    listDivider: colors.palette.grey331,
    primaryColor: colors.palette.redE10
  },
  low: {
    gradient: ['#2A80DF', '#073DA1'],
    backgroundColor: colors.palette.blue46C,
    dark: colors.palette.purple13E + '70',
    listDivider: colors.palette.grey331,
    primaryColor: colors.palette.blueDA1
  },
  mid: {
    gradient: ['#621EAA', '#8026E0', '#311381'],
    backgroundColor: colors.palette.purple855,
    dark: colors.palette.purple13E + '70',
    listDivider: colors.palette.grey331,
    primaryColor: colors.palette.purple6E0
  },
  high: {
    gradient: ['#B56700', '#FFD97A'],
    backgroundColor: colors.palette.yellow2302,
    dark: colors.palette.yellow704 + '70',
    listDivider: colors.palette.grey331,
    primaryColor: colors.palette.yellow902
  },
  vip: {
    gradient: ['#B56700', '#FFD97A'],
    backgroundColor: colors.palette.yellow2302,
    dark: colors.palette.yellow704 + '70',
    listDivider: '#FFD97A',
    primaryColor: colors.palette.yellowD0E
  },
}

export const MY_LEADERBOARD_LOADER_COLORS = ['#262626', '#252325', '#2b2b2b']

export const CONGRATULATIONS_MODAL_CONFIG = {
  nano: {
    backgroundColor: colors.palette.blue083E,
    dark: colors.palette.darkBlue82 + '70',
    headerImage: 'nano-header-image',
    borderGradient: [colors.palette.blue0F6D + '51', colors.palette.blue0F6C + 'ED', colors.palette.blue0F69 + '00'],
    rankBackground: colors.palette.blue1677,
  },
  micro: {
    backgroundColor: colors.palette.red401,
    dark: colors.palette.red303 + '70',
    headerImage: 'image_red_oval_shape',
    borderGradient: [colors.palette.redF4A, colors.palette.redA0E, colors.palette.red34F],
    rankBackground: colors.palette.brownF3B,
  },
  low: {
    backgroundColor: colors.palette.blue753,
    dark: colors.palette.purple13E + '70',
    headerImage: 'image_blue_oval_shape',
    borderGradient: [colors.palette.blue1CF + '51', colors.palette.blueCB5 + 'ED', colors.palette.blue5DD + '00'],
    rankBackground: colors.palette.blueE81,
  },
  mid: {
    backgroundColor: colors.palette.purple653,
    dark: colors.palette.purple13E + '70',
    headerImage: 'image_purple_oval_shape',
    borderGradient: [colors.palette.purple8C, colors.palette.purple8C + 'DE', colors.palette.purple8C + '00'],
    rankBackground: colors.palette.purpleB81,
  },
  high: {
    backgroundColor: colors.palette.yellow500,
    dark: colors.palette.yellow704 + '70',
    headerImage: 'image_dark_yellow_oval_shape',
    borderGradient: [colors.palette.yellow459 + '76', colors.palette.brown20 + 'FA', colors.palette.yellowC4F + '00'],
    rankBackground: colors.palette.brown53B,
  },
  vip: {
    backgroundColor: colors.palette.yellow500,
    dark: colors.palette.yellow704 + '70',
    headerImage: 'image_vip_oval_shape',
    borderGradient: [colors.palette.yellow459 + '76', colors.palette.brown20 + 'FA', colors.palette.yellowC4F + '00'],
    rankBackground: colors.palette.brown53B,
  },
}

export const LEADERBOARD_INFO_COLOR_CONFIG = {
  nano: {
    gradient: ['#2A80DF', '#073DA1'],
    containerBack: colors.palette.blue0814,
    infoBack: '#0D346C',
    dateContainer: colors.palette.blue439,
    timeContainer: colors.palette.purpleC26,
    userContainer: colors.palette.blue083E,
    userListRankContainer: colors.palette.blue0B5B,
    userRankGradient: [colors.palette.blue127F, `${colors.palette.white437E}`],
    headerColor: colors.palette.transparent,
  },
  micro: {
    gradient: ['#000000', '#CE3E10'],
    containerBack: colors.palette.brownA00,
    infoBack: '#680E0E',
    dateContainer: colors.palette.red606,
    timeContainer: colors.palette.red306,
    userContainer: colors.palette.red200,
    userListRankContainer: colors.palette.redD08,
    userRankGradient: [colors.palette.red615, `${colors.palette.grey050}`],
    headerColor: colors.palette.transparent,
  },
  low: {
    gradient: ['#2A80DF', '#073DA1'],
    containerBack: colors.palette.blue241,
    infoBack: '#0D346C',
    dateContainer: colors.palette.blue439,
    timeContainer: colors.palette.purpleC26,
    userContainer: colors.palette.blue753,
    userListRankContainer: colors.palette.blue369,
    userRankGradient: [colors.palette.blue3CE, `${colors.palette.grey050}`],
    headerColor: colors.palette.transparent,
  },
  mid: {
    gradient: ['#621EAA', '#8026E0', '#311381'],
    containerBack: colors.palette.purple92F,
    infoBack: colors.palette.purple26B,
    dateContainer: colors.palette.blue439,
    timeContainer: colors.palette.purpleC26,
    userContainer: colors.palette.purple653,
    userListRankContainer: colors.palette.purple969,
    userRankGradient: [colors.palette.purpleBA, `${colors.palette.grey050}`],
    headerColor: colors.palette.transparent,
  },
  high: {
    gradient: ['#B56700', '#FFD97A'],
    containerBack: colors.palette.brownA00,
    infoBack: '#3C2302',
    dateContainer: colors.palette.yellowA04,
    timeContainer: colors.palette.yellow302,
    userContainer: colors.palette.yellow500,
    userListRankContainer: colors.palette.yellowF08,
    userRankGradient: [colors.palette.yellow700, `${colors.palette.grey050}`],
    headerColor: colors.palette.transparent,
  },
  vip: {
    gradient: ['#B56700', '#FFD97A'],
    containerBack: colors.palette.brownA00,
    infoBack: '#3C2302',
    dateContainer: colors.palette.yellow112,
    timeContainer: '#3f3013',
    userContainer: colors.palette.yellow500,
    userListRankContainer: colors.palette.yellowF08,
    userRankGradient: [colors.palette.yellow700, `${colors.palette.grey050}`],
    headerColor: '#27100390',
    primaryColor: colors.palette.yellowD0E
  },
}

export const filterConfig = [
  { key: 'timeSlot1', title: '12AM-6AM', start: 0, end: 6 },
  { key: 'timeSlot2', title: '6AM-12PM', start: 6, end: 12 },
  { key: 'timeSlot3', title: '12PM-6PM', start: 12, end: 18 },
  { key: 'timeSlot4', title: '6PM-12AM', start: 18, end: 24 },
]

export enum GAME_TILES {
  LEADERBOARDS = 'leaderboards',
  TEXAS = 'texas',
  PLO = 'plo'
}

export const leaderboardGameTypes = [
  {
    id: GAME_TILES.TEXAS,
    title: "Hold'em",
    subtitle: 'Coming soon..',
    img: images['image_leaderboard_texas_tile'],
    primaryColor: colors.palette.pink058,
    secondaryColor: colors.palette.pinkBCD,
  },
  {
    id: GAME_TILES.PLO,
    title: 'PLO - 4,5,6',
    subtitle: 'Coming soon..',
    img: images['image_leaderboard_plo_tile'],
    primaryColor: colors.palette.green917,
    secondaryColor: colors.palette.green9B0,
  },
  {
    id: GAME_TILES.LEADERBOARDS,
    title: 'My Leaderboards',
    subtitle: 'Lifetime Winnings',
    img: images['image_leaderboard_my_leaderboard_tile'],
    primaryColor: colors.palette.purple4DC,
    secondaryColor: colors.palette.purpleAFF,
  },
]

export const HOME_LEADERBOARD_BANNER = "HOME_LEADERBOARD_BANNER"

export type StakeType = keyof LEADERBOARD_INFO_COLOR_CONFIG

import { ACTIVE_AVATAR } from '@constants'
import { PokerTableType } from '@models'
import { ShotsGameStatsInterface, ShotsOFPGameStatsInterface } from '@services'
import { colors } from '@theme'
import { PokerTableViewOFC } from '../../../../models/poker-tables/poker-table-view-ofc'
import { IPlayerNote } from './poker-modal-user-info.utils'

export interface PlayerInfoData {
  seatId: number
  isSelfUserAICMember: boolean
  isOpponent: boolean
  gameAnonymous: boolean
  isAllInFold: boolean
  isOFC: boolean
  isTourney: boolean
  username: string
  userId: number
  location: string
  stake: number | string
  stakeInBB: number | string
  device: string
  isKycComplete: number
  isVisible: boolean
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  newGameEngine: boolean
  userSeated: boolean
  gameId: number
  fantasyGroupId: number
  isZoom: boolean
  runMeterValue: number
  skillScore: number
  lbRank: number
  skillScoreRankDiff: number
  skillScoreScoreDiff: number
  skillScoreRank: number
}

export interface BadBeatSummaryData {
  runMeterValue: number
  badBeatsGiven: number
  badBeatsReceived: number
  showdownHands: number
}

export interface StatsFilterInterface {
  title: string
  value: number
  key: string
  desc: string
  selected: boolean
}

export interface RunMeterFiltersDataInterface {
  filters: StatsFilterInterface[]
  gameHandsForRunScore: number
}

export interface GameStatsFiltersDataInterface {
  filters: StatsFilterInterface[]
  period: number
}

export interface PokerModalUserInfoRef {
  show: (seatId: number, table: PokerTableType | PokerTableViewOFC, lbRank: number) => void
  hide: () => void
}

export const InitialPlayerInfoData: PlayerInfoData = {
  seatId: -1,
  isOpponent: false,
  gameAnonymous: false,
  isAllInFold: false,
  isOFC: false,
  isTourney: false,
  newGameEngine: true,
  username: '',
  userId: 0,
  location: '',
  isKycComplete: 0,
  stake: '',
  stakeInBB: '',
  device: '',
  isVisible: false,
  avatarId: 0,
  activeAvatar: ACTIVE_AVATAR.INTERNAL,
  avatarExternalImage: '',
  userSeated: false,
  gameId: 0,
  fantasyGroupId: 0,
  isZoom: false,
  runMeterValue: 1,
  lbRank: 0,
  skillScore: -1,
  skillScoreRankDiff: 0,
  skillScoreScoreDiff: 0,
  skillScoreRank: 0,
  isSelfUserAICMember: false
}

export const InitialNoteData: IPlayerNote = {
  activeColorIndex: 0,
  note: ''
}

export const InitialBadBeatSummaryData: BadBeatSummaryData = {
  runMeterValue: 1,
  badBeatsGiven: 0,
  badBeatsReceived: 0,
  showdownHands: 0
}

export const InitialStatsData: ShotsGameStatsInterface = {
  allin: 0,
  cbet: 0,
  checkRaise: 0,
  fold: 0,
  foldToCbet: 0,
  foldToThreeBet: 0,
  fta: 0,
  pfr: 0,
  steal: 0,
  threeBet: 0,
  ats: 0,
  vpip: 0,
  wsd: 0,
  wtsd: 0,
  timestamp: 0
}

export const InitialOFPStatsData: ShotsOFPGameStatsInterface = {
  totalHandsPlayed: 0,
  rph: 0,
  fantasyTOKPercent: 0,
  fantasyAAPercent: 0,
  fantasyKKPercent: 0,
  fantasyQQPercent: 0,
  fantasyPercent: 0,
  refantasyPercent: 0,
  foulPercent: 0,
  timestamp: 0
}

export const NoteColorTags = [
  colors.palette.white,
  colors.palette.yellowE3,
  colors.palette.orange23,
  colors.palette.red45,
  colors.palette.pink87,
  colors.palette.blueBF,
  colors.palette.turquoiseBF,
  colors.palette.green4F
]

export const ScreenId = 'PokerModal.UserInfo'

export const EMPTY_NOTES_PLACEHOLDER = 'Type here for player notes'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { colors } from '@theme'

export interface PlayerInfoData {
  seatId: number
  isOpponent: boolean
  gameAnonymous: boolean
  isAllInFold: boolean
  isTourney: boolean
  username: string
  userId: string | number
  location: string
  stake: number | string
  stakeInBB: number | string
  device: string
  isKycComplete: number
  isVisible: boolean
  avatarId: number
  newGameEngine: boolean
  userSeated: boolean
  gameId: number
  isZoom: boolean
  runMeterValue: number
  lbRank: number
}

export interface NoteData {
  activeColorIndex: number
  note: string
}

export interface CareerData {
  tournamentsPlayed: number
  tournamentsWon: number
  tournamentsCashed: number
  totalWinnings: number
}

export interface BadBeatSummaryData {
  runMeterValue: number
  badBeatsGiven: number
  badBeatsReceived: number
  showdownHands: number
}

export interface StatsData {
  vpip: number
  pfr: number
  threeBet: number
  foldToThreeBet: number
  cbet: number
  foldToCbet: number
  steal: number
  checkRaise: number
  wsd: number
  wtsd: number
  ats: number
  allin: number
  fold: number
  fta: number
}

export interface InfoIconCustomData {
  header?: string
  message?: string
}

export interface PokerModalUserInfoProps {
  componentsRef: SharedComponentsRef
}

export interface RunMeterFilterInterface {
  title: string
  value: number
  key: string
}

export interface GameStatsFilterInterface {
  title: string
  value: number
  key: string
}

export interface RunMeterFiltersDataInterface {
  filters: RunMeterFilterInterface[]
  gameHandsForRunScore: number
}

export interface GameStatsFiltersDataInterface {
  filters: GameStatsFilterInterface[]
  period: number
}

export interface PokerModalUserInfoRef {
  show: (seatId: number, table: PokerTableView | PokerTableViewNew, lbRank: number) => void
  hide: () => void
}

export const InitialPlayerInfoData: PlayerInfoData = {
  seatId: -1,
  isOpponent: false,
  gameAnonymous: false,
  isAllInFold: false,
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
  userSeated: false,
  gameId: 0,
  isZoom: false,
  runMeterValue: 1,
  lbRank: 0,
}

export const InitialNoteData: NoteData = {
  activeColorIndex: 0,
  note: ''
}

export const InitialBadBeatSummaryData: BadBeatSummaryData = {
  runMeterValue: 1,
  badBeatsGiven: 0,
  badBeatsReceived: 0,
  showdownHands: 0,
}

export const InitialCareerData: CareerData = {
  totalWinnings: 0,
  tournamentsCashed: 0,
  tournamentsPlayed: 0,
  tournamentsWon: 0
}

export const InitialStatsData: StatsData = {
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
}

export const InfoModalContentKeys = {
  'VPIP': {
    header: 'accountApi.voluntarilyPutInPotHeader',
    description: 'accountApi.voluntarilyPutInPotMessages'
  },
  'PFR': {
    header: 'accountApi.preFlopRaiseHeader',
    description: 'accountApi.preFlopRaiseMessage'
  },
  '3-BET': {
    header: 'accountApi.threeBetHeader',
    description: 'accountApi.threeBetMessage'
  },
  'FOLD TO 3-BET': {
    header: 'accountApi.foldToThreeBetHeader',
    description: 'accountApi.foldToThreeBetMessage'
  },
  'C-BET': {
    header: 'accountApi.cBetHeader',
    description: 'accountApi.cBetMessage'
  },
  'FOLD TO C-BET': {
    header: 'accountApi.foldTocBetHeader',
    description: 'accountApi.foldTocBetMessage'
  },
  'STEAL': {
    header: 'accountApi.stealHeader',
    description: 'accountApi.stealMessage'
  },
  'CHECK/RAISE': {
    header: 'accountApi.checkRaiseHeader',
    description: 'accountApi.checkRaiseMessage'
  },
  'WSD': {
    header: 'accountApi.wonShowdownHeader',
    description: 'accountApi.wonShowdownMessage'
  },
  'WTSD': {
    header: 'accountApi.wentToShowdownHeader',
    description: 'accountApi.wentToShowdownMessage'
  },
  'ALL-IN': {
    header: 'accountApi.allInStatsHeader',
    description: 'accountApi.allInStatsMessage'
  },
  'ATS': {
    header: 'accountApi.atsStatsHeader',
    description: 'accountApi.atsStatsMessage'
  },
  'FOLD': {
    header: 'accountApi.foldStatsHeader',
    description: 'accountApi.foldStatsMessage'
  },
  'FTA': {
    header: 'accountApi.ftaStatsHeader',
    description: 'accountApi.ftaStatsMessage'
  },
  'BBCGIVEN': {
    header: 'accountApi.bbcGivenHeader',
    description: 'accountApi.bbcGivenMessage'
  },
  'BBCRECEIVED': {
    header: 'accountApi.bbcReceivedHeader',
    description: 'accountApi.bbcReceivedMessage'
  },
  'BBCSHOWDOWNHANDS': {
    header: 'accountApi.bbcShowdownHandsHeader',
    description: 'accountApi.bbcShowdownHandsMessage'
  }
}

export const NoteColorTags = [
  colors.palette.white,
  colors.palette.yellowE3,
  colors.palette.orange23,
  colors.palette.red45,
  colors.palette.pink87,
  colors.palette.blueBF,
  colors.palette.turquoiseBF,
  colors.palette.green4F,
]

export const ScreenId = 'PokerModal.UserInfo'

export const EMPTY_NOTES_PLACEHOLDER = 'Type here for player notes'

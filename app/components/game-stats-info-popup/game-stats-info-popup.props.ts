import { SHOTS_GAME_STATS_GAME_TYPE } from '@services'

export enum StatKeysType {
  // OFP
  HANDS = 'hands',
  RPH = 'rph',
  FANTASY = 'fantasy',
  REFANTASY = 'refantasy',
  FOUL = 'foul',
  ENTERING_FANTASY = 'enteringFantasy',

  // CASH
  VPIP = 'VPIP',
  PFR = 'PFR',
  TBET = 'TBET',
  FTTBET = 'FTTBET',
  CBET = 'CBET',
  FTCBET = 'FTCBET',
  STEAL = 'STEAL',
  CR = 'CR',
  WTSD = 'WTSD',
  WSD = 'WSD',

  // AOF
  ALLIN = 'ALLIN',
  FOLD = 'FOLD',
  ATS = 'ATS',
  FTA = 'FTA',

  // BBC
  BBC_RUN_METER = 'BBC_RUN_METER',
  BBC_SHOWDOWN = 'BBC_SHOWDOWN',
  BBC_GIVEN = 'BBC_GIVEN',
  BBC_RECEIVED = 'BBC_RECEIVED',

  // SKILL SCORE LABELS
  SKILL_SCORE_ITM = 'SKILL_SCORE_ITM',
  SKILL_SCORE_ROI = 'SKILL_SCORE_ROI',
  SKILL_SCORE_TOURNAMENT_PLAYED = 'SKILL_SCORE_TOURNAMENT_PLAYED',
  SKILL_SCORE_WINNINGS = 'SKILL_SCORE_WINNINGS',
  SKILL_SCORE_FT = 'SKILL_SCORE_FT',
  SKILL_SCORE_FIRST_RANK = 'SKILL_SCORE_FIRST_RANK',
  SKILL_SCORE_BIGGEST_SCORE= 'SKILL_SCORE_BIGGEST_SCORE'
}

export interface IStatsItem {
  infoHeader: string
  infoMessage: string
  statKey: StatKeysType
}

export const OFP_STATS_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.ofpHandsHeader',
    infoMessage: 'pokerShots.ofpHandsMessage',
    statKey: StatKeysType.HANDS
  },
  {
    infoHeader: 'pokerShots.ofpRphHeader',
    infoMessage: 'pokerShots.ofpRphMessage',
    statKey: StatKeysType.RPH
  },
  {
    infoHeader: 'pokerShots.ofpFantasyHeader',
    infoMessage: 'pokerShots.ofpFantasyMessage',
    statKey: StatKeysType.FANTASY
  },
  {
    infoHeader: 'pokerShots.ofpRefantasyHeader',
    infoMessage: 'pokerShots.ofpRefantasyMessage',
    statKey: StatKeysType.REFANTASY
  },
  {
    infoHeader: 'pokerShots.ofpFoulHeader',
    infoMessage: 'pokerShots.ofpFoulMessage',
    statKey: StatKeysType.FOUL
  },
  {
    infoHeader: 'pokerShots.ofpEnteringFantasyHeader',
    infoMessage: 'pokerShots.ofpEnteringFantasyMessage',
    statKey: StatKeysType.ENTERING_FANTASY
  }
]

export const CASH_STATS_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.cashVPIPHeader',
    infoMessage: 'pokerShots.cashVPIPMessage',
    statKey: StatKeysType.VPIP
  },
  {
    infoHeader: 'pokerShots.cashPFRHeader',
    infoMessage: 'pokerShots.cashPFRMessage',
    statKey: StatKeysType.PFR
  },
  {
    infoHeader: 'pokerShots.cashTBETHeader',
    infoMessage: 'pokerShots.cashTBETMessage',
    statKey: StatKeysType.TBET
  },
  {
    infoHeader: 'pokerShots.cashFTTBETHeader',
    infoMessage: 'pokerShots.cashFTTBETMessage',
    statKey: StatKeysType.FTTBET
  },
  {
    infoHeader: 'pokerShots.cashCBETHeader',
    infoMessage: 'pokerShots.cashCBETMessage',
    statKey: StatKeysType.CBET
  },
  {
    infoHeader: 'pokerShots.cashFTCBETHeader',
    infoMessage: 'pokerShots.cashFTCBETMessage',
    statKey: StatKeysType.FTCBET
  },
  {
    infoHeader: 'pokerShots.cashSTEALHeader',
    infoMessage: 'pokerShots.cashSTEALMessage',
    statKey: StatKeysType.STEAL
  },
  {
    infoHeader: 'pokerShots.cashCRHeader',
    infoMessage: 'pokerShots.cashCRMessage',
    statKey: StatKeysType.CR
  },
  {
    infoHeader: 'pokerShots.cashWSDHeader',
    infoMessage: 'pokerShots.cashWSDMessage',
    statKey: StatKeysType.WSD
  },
  {
    infoHeader: 'pokerShots.cashWTSDHeader',
    infoMessage: 'pokerShots.cashWTSDMessage',
    statKey: StatKeysType.WTSD
  }
]

export const AOF_STATS_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.aofALLINHeader',
    infoMessage: 'pokerShots.aofALLINMessage',
    statKey: StatKeysType.ALLIN
  },
  {
    infoHeader: 'pokerShots.aofFOLDHeader',
    infoMessage: 'pokerShots.aofFOLDMessage',
    statKey: StatKeysType.FOLD
  },
  {
    infoHeader: 'pokerShots.aofFTAHeader',
    infoMessage: 'pokerShots.aofFTAMessage',
    statKey: StatKeysType.FTA
  },
  {
    infoHeader: 'pokerShots.aofATSHeader',
    infoMessage: 'pokerShots.aofATSMessage',
    statKey: StatKeysType.ATS
  }
]

export const SKILL_SCORE_LABEL_INFO_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.skillScoreLabelITMHeader',
    infoMessage: 'pokerShots.skillScoreLabelITMMessage',
    statKey: StatKeysType.SKILL_SCORE_ITM
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelROIHeader',
    infoMessage: 'pokerShots.skillScoreLabelROIMessage',
    statKey: StatKeysType.SKILL_SCORE_ROI
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelTouranmentsPlayedHeader',
    infoMessage: 'pokerShots.skillScoreLabelTouranmentsPlayedMessage',
    statKey: StatKeysType.SKILL_SCORE_TOURNAMENT_PLAYED
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelWinningsHeader',
    infoMessage: 'pokerShots.skillScoreLabelWinningsMessage',
    statKey: StatKeysType.SKILL_SCORE_WINNINGS
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelFTHeader',
    infoMessage: 'pokerShots.skillScoreLabelFTMessage',
    statKey: StatKeysType.SKILL_SCORE_FT
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelFirstRankHeader',
    infoMessage: 'pokerShots.skillScoreLabelFirstRankMessage',
    statKey: StatKeysType.SKILL_SCORE_FIRST_RANK
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelBiggestScoreHeader',
    infoMessage: 'pokerShots.skillScoreLabelBiggestScoreMessage',
    statKey: StatKeysType.SKILL_SCORE_BIGGEST_SCORE
  }
]

export const SCROLL_DELAY = 400

export interface IStatRow {
  statItem: IStatsItem
  statKey: StatKeysType
  shouldTranslate?: boolean
  isDark?: boolean
}

export interface IOFPGameStatsInfoProps {
  statKey: StatKeysType
  gameType?: SHOTS_GAME_STATS_GAME_TYPE
  statsData?: IStatsItem[]
  shouldTranslate?: boolean
  isDark?: boolean
  headerText?: string
  listHeaderText?: string
}

export interface IStatsHeader {
  headerText: string
  isDark?: boolean
}

export interface IStatsListHeader {
  listHeaderText: string
  isDark?: boolean
}

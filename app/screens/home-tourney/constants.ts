export const TOURNAMENT_SCHEDULE = 'Tournament Schedule'

export enum TourneyTab {
  ALL_NO_FILTER = 'ALL_NO_FILTER',
  ALL = 'ALL',
  SATELLITES = 'SATELLITES',
  SPECIAL1 = 'SPECIAL1',
  SPECIAL2 = 'SPECIAL2',
}

export enum TourneyCategory {
  FEATURED = 'FEATURED',
  UPCOMING = 'UPCOMING',
  HIDESATTY = 'HIDESATTY',
  STARTED = 'STARTED',
  FINISHED = 'FINISHED',
}

export enum TourneyFormat {
  ALL = 'ALL',
  FREEZE_OUT = 'FREEZE_OUT',
  REENTRY = 'REENTRY',
  REBUYADDON = 'REBUYADDON',
  TIMEBOMB = 'TIMEBOMB',
  MULTIFLIGHT = 'MULTIFLIGHT',
  KNOCKOUT = 'KNOCKOUT',
  WINTHEBUTTON = 'WINTHEBUTTON'
}

export enum GameType {
  HOLDEM = 'HOLDEM',
  PLO = 'PLO'
}

export enum BuyIn {
  LOW = 'LOW',
  MID = 'MID',
  HIGH = 'HIGH'
}

export enum TourneySortBy {
  TIME_ASC = 'TIME_ASC',
  TIME_DESC = 'TIME_DESC',
  BUYIN_ASC = 'BUYIN_ASC',
  BUYIN_DESC = 'BUYIN_DESC',
  PRIZE_DESC = 'PRIZE_DESC',
}

export enum LobbyType {
  TOURNAMENT = 'TOURNAMENT',
  FREEROLL = 'FREE_ROLL',
}

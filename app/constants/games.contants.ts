export const MAX_OPEN_TABLES = 3

export const GameVariants = {
  '1': 'Hold\'em',
  '2': '4 PLO',
  '17': '5 PLO',
  '18': 'Texas 6+',
  '20': '6 PLO',
}

export enum GAME_LIST_TYPE {
  CASH_GAME = 'cashGame',
  PRACTICE_GAME = 'practiceGame',
  PRIVATE_GAME = 'privateGame',
  TOURNAMENT = 'tournament',
  SIT_AND_GO = 'sitAndGo',
  ZOOM_GAME = 'Zoom'
}

export enum GAME_TYPE {
  ZOOM_GAME = 'Zoom'
}

export enum LOBBY_TYPE {
  CASH_GAME = 1,
  TOURNEY = 2,
  PRACTICE_GAME = 9,
  OFC = 10,
  SNG = 3
}

export enum GAME_ID {
  HOLD_EM = 1,
  PLO_4 = 2,
  PLO_5 = 17,
  PLO_6 = 20
}

export enum NUMBER_OF_CARDS {
  PLO_4 = 4,
  PLO_5 = 5,
  PLO_6 = 6,
  HOLD_EM = 2
}

export enum COIN_TYPE {
  PRACTICE = 2,
  CASH = 1
}

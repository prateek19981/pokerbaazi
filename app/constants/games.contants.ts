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
}

export enum LOBBY_TYPE {
  CASH_GAME = 1,
  TOURNEY = 2,
  PRACTICE_GAME = 9,
  OFC = 10,
  SNG = 3
}

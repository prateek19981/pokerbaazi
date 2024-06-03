export const LOBBY_ID = {
  RING_GAME: 1,
  TOURNAMENT: 2,
  ZOOM_GAME: 11,
  ALL_IN_OR_FOLD: 12,
  TUTORIAL: 0,
  PRIVATE_TABLE: 4,
  OPEN_FACE: 10,
  FREEROLL: 9
}

export enum USER_STATE {
  SITOUT = 'sitout',
  FOLD = 'fold',
  RESERVED = 'reserved'
}

export enum CURRENT_SEAT_STATE {
  RESERVED = 'reserved',
  EMPTY = 'empty',
  NONE = 'none'
}

export enum GAME_MESSAGES {
  SERVER_MAINTENANCE = 5,
  EV_CHOP = 6,
  HAND_END_BUYOUT_SUCCESS = 9,
  HAND_END_BUYOUT_FAILED = 10,
  UNKNOWN = 999,
}

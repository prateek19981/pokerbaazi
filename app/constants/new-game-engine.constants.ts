export const LOBBY_ID = {
  RING_GAME: 1,
  ZOOM_GAME: 11,
  ALL_IN_OR_FOLD: 12,
  TUTORIAL: 0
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

import {
  ADVANCE_PLAYER_ACTION,
  AUTO_POST_BB,
  CHATTING,
  GAME_INIT,
  GAME_START,
  HAND_STRENGTH,
  HOLE_CARDS,
  JOIN,
  PLAYER_INFO,
  PLAYER_NOTES,
  POT_INFO,
  QUIT_TABLE,
  REQUEST_STATUS,
  RESERVE_SEAT,
  RIT,
  ROOM_DATA,
  SEAT_INFO,
  SHOW_CARDS,
  SMILY,
  STRADDLE,
  TAKE_SEAT,
  THEME_ENGINE,
  TOPUP,
  TOPUP_LOAD,
  TOTAL_POT_INFO,
  USER_ACTION,
  USER_PROFIT_LOSS,
  USER_STATISTICS,
  WAIT_LIST_STATUS,
  WAITING_LIST,
} from '../../services/new-connector/methods/sfs-connector-methods'

export const DEAL_CARDS = 'dealCards'
export const SHOW_SPINNER = 'showSpinner'
export const REVEAL_CARDS = 'revealCards'
export const POT_SPLIT_ANIMATION = 'potSplitAnimation'
export const SHOW_WINNING = 'showWinning'
export const BET_CHIPS = 'betChips'
export const RESET_GAME_TABLE_CONFIG = 'resetGameTableConfig'
export const ROOM_CONFIG = 'roomConfig'
export const SHOW_STATIC_TABLE_CARDS = 'showStaticTableCards'
export const SHOW_STATIC_CHIPS = 'showStaticChips'
export const SHOW_BACK_CARDS = 'showBackCards'
export const RESET_USER_ACTION_BADGE = 'resetUserActionBadge'
export const REMOVE_BACK_CARDS = 'removeBackCards'
export const STOP_SHOW_SPINNER = 'stopShowSpinner'
export const COLLECT_CHIPS = 'collectChips'
export const INITIAL_CAPTION = 'initialCaption'
export const DISCONNECTED = 'disconnected'
export const SIT_OUT = 'sitOut'
export const CALL = 'Call'
export const RAISE = 'Raise'
export const GAME_READY = 'gameReady'
export const USER_TURN = 'userTurn'
export const DEALER_CARDS = 'dealerCards'
export const WINNER_INFO = 'winnerInfo'
export const SEAT = 'seat'
export const ROOM_SPECS = 'roomSpecs'
export const SITOUT = 'sitOut'
export const LEAVE_SEAT = 'leaveSeat'
/**
 * Array of all events
 */
export const events = [
  GAME_INIT,
  SEAT_INFO,
  POT_INFO,
  SEAT,
  GAME_START,
  HOLE_CARDS,
  USER_TURN,
  ADVANCE_PLAYER_ACTION,
  DEALER_CARDS,
  RIT,
  WINNER_INFO,
  HAND_STRENGTH,
  WAIT_LIST_STATUS,
  WAITING_LIST,
  PLAYER_INFO,
  REQUEST_STATUS,
  RESERVE_SEAT,
  TAKE_SEAT,
  CHATTING,
  TOPUP_LOAD,
  TOPUP,
  SMILY,
  USER_PROFIT_LOSS,
  USER_STATISTICS,
  SITOUT,
  SHOW_CARDS,
  AUTO_POST_BB,
  RIT,
  PLAYER_NOTES,
  STRADDLE,
  QUIT_TABLE,
  ROOM_DATA,
  USER_ACTION,
  JOIN,
  ROOM_SPECS,
  THEME_ENGINE,
  TOTAL_POT_INFO,
]

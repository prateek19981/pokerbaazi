/** Game table requests **/

export const RESERVE_SEAT_REQUEST = 'game.reserve_Seat'
export const TAKE_SEAT_REQUEST = 'game.take_Seat'
export const LEAVE_SEAT_REQUEST = 'game.leave_Seat'
export const TOPUP_LOAD_REQUEST = 'game.topup_load'
export const TOPUP_REQUEST = 'game.topup'
export const CHATING_REQUEST = 'game.chating'
export const SMILY_REQUEST = 'game.smily'
export const USERS_PROFIT_LOSS_REQUEST = 'game.users_profit_loss'
export const USER_STATISTICS_REQUEST = 'game.user_statistics'
export const SITOUT_REQUEST = 'game.sitout'
export const WAITING_LIST_REQUEST = 'game.waiting_list'
export const SHOW_CARDS_REQUEST = 'game.show_cards'
export const AUTO_POST_BB_REQUEST = 'game.auto_post_bb'
export const USER_ACTION_REQUEST = 'game.user_action'
export const RIT_REQUEST = 'game.rit'
export const PLAYER_NOTES_REQUEST = 'game.player_notes'
export const STRADDLE_REQUEST = 'game.straddle'
export const ADVANCE_PLAYER_ACTION_REQUEST = 'game.advance_player_action'
export const JOIN_GAME_REQUEST = 'game.join'
export const LOBBY_DETAILS_REQUEST = 'lobby.lobby_details'
export const ZOOM_JOIN_GAME_REQUEST = 'zoomlobby.join_game'
export const ZOOM_JOIN_TABLE_REQUEST = 'zoomlobby.join_table'
export const ZOOM_LEAVE_GAME_REQUEST = 'zoomgame.leave_game'
export const LOBBY_ROOM_DETAILS = 'lobby.roomDetails'
export const GAME_HAND_HISTORY = 'game.hand_history'
export const ZOOM_GAME_PLAYER_ACTION = 'zoomgame.player_action'
export const ZOOM_GAME_ADVANCE_PLAYER_ACTION = 'zoomgame.player_advance_action'
export const THROW_OBJECT = 'game.throw_object'
export const POKER_ODDS = 'game.poker_odds'
export const DEALER_CHAT = 'game.dealer_chat'
export const USER_BALANCE_INFO = 'zoomlobby.user_balance_info'
export const GAME_USER_BALANCE = 'game.user_balance_info'

/** Auto responses from server **/

export const ROOM_DETAILS_REQUEST = 'lobby.room_details'
export const GAME_INIT_REQUEST = 'game.game_init'
export const SEAT_INFO_REQUEST = 'game.seatInfo'
export const POT_INFO_REQUEST = 'game.potInfo'
export const SEAT_REQUEST = 'game.seat'
export const GAME_START_REQUEST = 'game.game_start'
export const HOLE_CARDS_REQUEST = 'game.hole_cards'
export const USER_TURN_REQUEST = 'game.user_turn'
export const DEALER_CARDS_REQUEST = 'game.dealer_cards'
export const WINNER_INFO_REQUEST = 'game.winnerInfo'
export const GAME_READY_REQUEST = 'game.game_ready'
export const HAND_STRENGTH_REQUEST = 'game.hand_strength'
export const WAIT_LIST_STATUS_REQUEST = 'game.wait_list_status'
export const PLAYER_INFO_REQUEST = 'game.player_info'
export const REQUEST_STATUS_REQUEST = 'game.request_status'
export const LOBBY_REQUEST_STATUS = 'lobby.request_status'
export const LOBBY_DUMMY_REQUEST = 'lobby.dummy'
export const SHOW_HOLE_CARDS_REQUEST = 'game.show_hole_cards'
export const TABLE_INIT_REQUEST = 'game.game_alldata'
export const TABLE_QUIT_REQUEST = 'game.quit_table'
export const TABLE_RESET = 'game.reset_data'
export const JOIN_SIMILAR_TABLE = 'game.join_similar_table'
export const ZOOM_GO_TO_MY_TABLE = 'zoomlobby.go_to_my_table'
export const GAME_QUIT_TABLE = 'game.quit_table'
export const RESTORE_ZOOM_LOBBY = 'lobby.join_zoom_lobby'

/** Event names emitted to game table model **/
export const LOBBY_DETAILS = 'lobbyDetails'
export const ROOM_DETAILS = 'roomDetails'
export const GAME_INIT = 'gameInit'
export const SEAT_INFO = 'seatInfo'
export const POT_INFO = 'potInfo'
export const SEAT = 'seat'
export const GAME_START = 'gameStart'
export const HOLE_CARDS = 'holeCards'
export const USER_TURN = 'lastUserTurnDetails'
export const ADVANCE_PLAYER_ACTION = 'advancePlayerAction'
export const DEALER_CARDS = 'dealerCards'
export const WINNER_INFO = 'winnerInfo'
export const GAME_READY = 'gameReady'
export const HAND_STRENGTH = 'handStrengthDetails'
export const WAIT_LIST_STATUS = 'waitingList'
export const PLAYER_INFO = 'playerInfo'
export const REQUEST_STATUS = 'requestStatus'
export const RESERVE_SEAT = 'reserveSeat'
export const TAKE_SEAT = 'takeSeat'
export const LEAVE_SEAT = 'leaveSeat'
export const TOPUP_LOAD = 'topUpLoad'
export const TOPUP = 'topUpDetails'
export const CHATTING = 'chatting'
export const SMILY = 'smiley'
export const USER_PROFIT_LOSS = 'usersProfitLoss'
export const USER_STATISTICS = 'userStatistics'
export const SITOUT = 'sitOutDetails'
export const WAITING_LIST = 'waitingList'
export const SHOW_CARDS = 'showCards'
export const AUTO_POST_BB = 'autoPostBigBlind'
export const USER_ACTION = 'userAction'
export const RIT = 'rit'
export const PLAYER_NOTES = 'playerNotes'
export const STRADDLE = 'straddle'
export const JOIN = 'join'
export const QUIT_TABLE = 'quitTable'
export const ROOM_DATA = 'roomData'
export const ROOM_SPECS = 'roomInfo'
export const THEME_ENGINE = 'themeEngine'
export const INITIAL = 'initial'
export const STOP_SPINNER = 'stopSpinner'
export const COLLECT_TABLE_CHIPS = 'collectTableChips'
export const AUTO_MUCK_CARDS = 'autoMuckCards'
export const TABLE_CHIPS = 'tableChips'
export const SHOW_STATIC_BACK_CARDS = 'showStaticBackCards'
export const RESET_USER_BADGE = 'resetUserBadge'
export const RESET_GAME_TABLE = 'resetGameTable'
export const STATIC_CARDS = 'staticCards'
export const REMOVE_BACK_CARD = 'removeBackCard'
export const ROUND_STOP_RESPONSE = 'RoundStopResponse'
export const USER_STATE_CHANGE_RESPONSE = 'userStateChangeResponse'
export const BACK_ACTION = 'backAction'
export const WINNER_BALANCE = 'winnerBalance'
export const USER_JOIN_ACTION_RESPONSE = 'UserJoinActionResponse'
export const SHOW_HOLE_CARDS = 'showHoleCards'
export const ZOOM_GAME_JOINED = 'zoomGameJoined'
export const LEAVE_ZOOM_GAME = 'leaveZoomGame'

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
  INITIAL,
  STOP_SPINNER,
  COLLECT_TABLE_CHIPS,
  AUTO_MUCK_CARDS,
  TABLE_CHIPS,
  SHOW_STATIC_BACK_CARDS,
  RESET_USER_BADGE,
  RESET_GAME_TABLE,
  STATIC_CARDS,
  REMOVE_BACK_CARD,
  ROUND_STOP_RESPONSE,
  USER_STATE_CHANGE_RESPONSE,
  BACK_ACTION,
  WINNER_BALANCE,
  USER_JOIN_ACTION_RESPONSE,
  ZOOM_JOIN_GAME_REQUEST,
  ZOOM_LEAVE_GAME_REQUEST,
  LOBBY_ROOM_DETAILS,
  LOBBY_DETAILS,
  SHOW_HOLE_CARDS,
  SHOW_HOLE_CARDS_REQUEST,
  ZOOM_GAME_JOINED,
  LEAVE_ZOOM_GAME,
  ZOOM_JOIN_TABLE_REQUEST,
  TABLE_QUIT_REQUEST,
  JOIN_SIMILAR_TABLE,
  ZOOM_GO_TO_MY_TABLE,
  POKER_ODDS,
  DEALER_CHAT
]

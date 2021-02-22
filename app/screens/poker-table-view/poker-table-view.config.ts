import { useRef } from 'react'
import { Device } from '@utils'

const WINNING_SHOW_DURATION = 5000
const WINNING_HIDE_DURATION = 50
export const DURATION_BLOCKS = {
  SHIFT_SEATS: 500,

  PLAYER_BADGE_INIT: 200,
  PLAYER_BADGE_SHOW: 200,
  PLAYER_BADGE_HIDE: 200,
  PLAYER_BADGE_CLEAN: 150,

  PLAYER_IMAGE_INIT: 150,
  PLAYER_IMAGE_STATUS: 150,
  PLAYER_IMAGE_CLEAN: 150,
  PLAYER_IMAGE_SHOW: 150,
  PLAYER_IMAGE_HIDE: 150,

  DEAL_CARDS_OPEN: 150,
  DEAL_CARDS_SCALE: 75,
  DEAL_CARDS_HIGHLIGHT: 150,
  DEAL_CARDS_REMOVE: 75,
  DEAL_CARDS_RESET: 75,
  DEAL_CARDS_DEALING: 75,
  DEAL_CARDS_DIM: 75,

  TIMING_HIDE: 150,

  DEALER_SHOW: 200,
  DEALER_HIDE: 200,

  WINNER_START: 0,
  WINNER_SHOW: 250,
  WINNER_PARTICLES: 2000,
  WINNER_HIDE: WINNING_SHOW_DURATION - WINNING_HIDE_DURATION,
  WINNER_END: WINNING_SHOW_DURATION,

  OPEN_CARDS_HIGHLIGHT: 100,
  OPEN_CARDS_RESET_START: 0,
  OPEN_CARDS_RESET_END: 500,

  OPEN_CARDS_FLOP_MOVE_1: 500,
  OPEN_CARDS_FLOP_OPEN_1: 750,
  OPEN_CARDS_TURN_MOVE_1: 500,
  OPEN_CARDS_TURN_OPEN_1: 750,
  OPEN_CARDS_RIVER_MOVE_1: 500,
  OPEN_CARDS_RIVER_OPEN_1: 1000,

  OPEN_CARDS_FLOP_OPEN_2: 750,
  OPEN_CARDS_TURN_OPEN_2: 750,
  OPEN_CARDS_RIVER_OPEN_2: 1000,

  MOVE_CHIPS_CHIP_START: 0,
  MOVE_CHIPS_CHIP_BET: 150,
  MOVE_CHIPS_CHIP_COLLECTION: 650,
  MOVE_CHIPS_CHIP_WIN: 1150,
  MOVE_CHIPS_POTS_WIN_START: 0,
  MOVE_CHIPS_POTS_WIN_BANC: 500,
  MOVE_CHIPS_POTS_WIN_END: 700,
  MOVE_CHIPS_POTS_WIN_START_RIT: 700,
  MOVE_CHIPS_POTS_WIN_BANC_RIT: 1200,
  MOVE_CHIPS_POTS_WIN_END_RIT: 1900,
  MOVE_CHIPS_BUMP_START: 0,
  MOVE_CHIPS_BUMP_BUMP: 50,
  MOVE_CHIPS_POTS_HIDDEN: 0,
  MOVE_CHIPS_POTS_ACTIVE: 200,
  MOVE_CHIPS_POTS_BUMP: 250,

  CHAT_BUBBLE_SHOW: 75,
  CHAT_BUBBLE_HIDE: 75,

  EMOJI_SHOW: 100,
  EMOJI_HIDE: 100,

  PERCENTAGE_SHOW: 75,
  PERCENTAGE_HIDE: 75
}

export type DURATION_TYPE = typeof DURATION_BLOCKS

const EVENTS_EXPIRY = {

  'table-spinner-timing-show': 0,
  'table-spinner-timing-hide': DURATION_BLOCKS.TIMING_HIDE,

  'table-dealer-show': DURATION_BLOCKS.DEALER_SHOW,

  'table-player-image-init': DURATION_BLOCKS.PLAYER_IMAGE_INIT,
  'table-player-image-show': DURATION_BLOCKS.PLAYER_IMAGE_SHOW,
  'table-player-image-status': DURATION_BLOCKS.PLAYER_IMAGE_STATUS,
  'table-player-image-hide': DURATION_BLOCKS.PLAYER_IMAGE_HIDE,

  'table-player-badge-init': DURATION_BLOCKS.PLAYER_BADGE_INIT,
  'table-player-badge-show': DURATION_BLOCKS.PLAYER_BADGE_SHOW,
  'table-player-badge-status': DURATION_BLOCKS.PLAYER_BADGE_SHOW,
  'table-player-badge-balance': DURATION_BLOCKS.PLAYER_BADGE_SHOW,
  'table-player-badge-hide': DURATION_BLOCKS.PLAYER_BADGE_HIDE,

  'table-move-chips-bet-chips': DURATION_BLOCKS.MOVE_CHIPS_CHIP_BET,
  'table-move-chips-win-chips': DURATION_BLOCKS.MOVE_CHIPS_POTS_WIN_END_RIT,
  'table-move-chips-collect-chips': DURATION_BLOCKS.MOVE_CHIPS_CHIP_COLLECTION,
  'table-move-chips-update-pot-amounts': DURATION_BLOCKS.MOVE_CHIPS_POTS_ACTIVE,

  'table-deal-cards-open-cards': DURATION_BLOCKS.DEAL_CARDS_OPEN,
  'table-deal-cards-deal-cards': DURATION_BLOCKS.DEAL_CARDS_DEALING,
  'table-deal-cards-remove-cards': DURATION_BLOCKS.DEAL_CARDS_REMOVE,
  'table-open-cards-open': 8000,
  'table-open-cards-highlight': DURATION_BLOCKS.DEAL_CARDS_DEALING,

  'table-shift-seats': DURATION_BLOCKS.SHIFT_SEATS,
  'table-winner-show': DURATION_BLOCKS.WINNER_END,
  'table-chat-bubble-show': DURATION_BLOCKS.CHAT_BUBBLE_SHOW,
  'table-emoji-show': DURATION_BLOCKS.EMOJI_SHOW,

}

export const getEventExpiry = (event) => {

  if (event.type === 'table-spinner-timing-show') {
    return (event.params.spinnerInfo.timerTime + 1) * 1000
  } else {
    return EVENTS_EXPIRY[event.type]
  }

}

// FIXME: Temporarily disabling event queue so we could safely deploy to test users.
//        Will re-enable after making sure it's working consistently.
export const enableQueue = !Device.isRelease
export const enableAudio = true
export const enableLazyModals = true
const enableBlocks = true
const enableMainModals = true
const enableViewModals = true

export const BlocksEnabled = {
  dealCards: enableBlocks || false,
  moveChips: enableBlocks || false,
  openCards: enableBlocks || false,
  playerImage: enableBlocks || false,
  playerBadge: enableBlocks || false,
  timing: enableBlocks || false,
  winner: enableBlocks || false,
  dealer: enableBlocks || false,
  chatBubble: enableBlocks || false,
  emoji: enableBlocks || false,
  handStrength: enableBlocks || false,
  winningHand: enableBlocks || false,
}

export const ModalsEnabled = {
  // Table Specific Modals
  userActionMain: enableViewModals || false,
  userActionRaise: enableViewModals || false,
  userActionAdvance: enableViewModals || false,
  userPostBlinds: enableViewModals || false,
  joinWaitingList: enableViewModals || false,
  tourneyBreak: enableViewModals || false,
  reJoinTable: enableViewModals || false,
  addOnModal: enableViewModals || false,
  bountyModal: enableViewModals || false,
  reBuyModal: enableViewModals || false,
  tourneyAddOnAction: enableViewModals || false,
  tourneyMessageModal: enableViewModals || false,
  commonModal: enableViewModals || false,

  // Common Modals
  pokerModalMenu: enableMainModals || false,
  pokerModalSettings: enableMainModals || false,
  pokerModalTheme: enableMainModals || false,
  pokerModalPlayerDetails: enableMainModals || false,
  pokerModalGameTableStats: enableMainModals || false,
  pokerModalMiniTourney: enableMainModals || false,
  pokerModalHandHistory: enableMainModals || false,
  pokerModalCha: enableMainModals || false,
  pokerModalBuyIn: enableMainModals || false,
  pokerModalTopup: enableMainModals || false,
}

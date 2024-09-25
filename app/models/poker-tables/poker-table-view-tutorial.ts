import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'

import { DummyRoomHandler, roomManager } from '@services'
import { ACTIVE_AVATAR, CONNECT_STATUS, GAME_ID, LOBBY_ID, NUMBER_OF_CARDS } from '@constants'
import { Logger, trackEventCleverTap, TRACK_EVENTS, Timer } from '@utils'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { AppLanguage } from '../app-state'
import { CurrentTheme } from './poker-table-view-new'

const pokerTableProps = {
  roomId: types.string,
  gameId: types.integer,
  id: types.identifier,
  lobbyId: types.integer,
  uniquePlayerId: types.integer,
  zoomConfigId: types.integer,
  startingPlayerChips: types.frozen(0),
  isSitOutDummyTable: types.optional(types.boolean, false),
  numberOfSeats: types.number
}

const pokerTableInitState = () => ({
  willDestroy: false,
  forceActive: false,

  connectStatus: CONNECT_STATUS.NONE,

  initialized: false,
  replacingTableInitialized: false,
  pointsReady: false,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,
  isShiftingTable: false,
  isTableClosed: false,

  connected: false,
  newGameEngine: true,

  sitOutAmount: null,
  sitOutRefId: null,

  userKickedOut: false,
  isTableExiting: false,
  raisedAmount: 20,
  showControllerButton: true,
  showPauseButton: true,
  tutorialModalOpened: false,
  showScreenBlocker: false,
  isDetached: false,
  showHeadToPracticeModal: false,

  playingTutorial: false,
  pausedManually: false,
  currentEventIndex: 0,
  eventsStartTimestamp: null,
  tutorialEvents: [],
  lastPlayEventResolver: null,
  tutorialStarted: false,
  tutorialTimer: {}

})

const pokerTableGameState = (self) => ({
  /** @param eventQueueManager: {EventQueueManager} */
  eventQueueManager: new EventQueueManager(self.roomId),

  /** @param isReplacingTable: {types.boolean} */
  isReplacingTable: false,

  /** @param userSeated: {types.boolean} */
  userSeated: false,

  /** @param userTabTimer: {types.boolean} */
  userTabTimer: false,

  /** @param isJoiningSimilarTable: {types.boolean} */
  isJoiningSimilarTable: false,

  replacingTableData: null
})

const pokerTableLeaderboardState = () => ({
  lbCurrentRank: 0,
  lbWinnerData: null,
  leaderboardData: null
})

const pokerTableModelHooks = (self) => ({
  afterAttach: () => {
    self.initializeDummyConnector()
  },

  beforeDetach: () => {
    try {
      Logger.log(`PokerTableViewNew::beforeDetach, roomId: ${self.roomId}`)
      roomManager.deleteRoom(self.uniquePlayerId)
      self.isDetached = true
      self.tutorialStarted = false
    } catch (e) {
      Logger.log(`Error while detaching ${self.roomId} : ${e}`)
    }
  },

  initializeDummyConnector: () => {
    self.initializeRoom()
    self.setConnectStatus(CONNECT_STATUS.CONNECTED)
  },

  initializeRoom: () => {
    self.room = roomManager.createRoom(self.uniquePlayerId, self.roomId, new DummyRoomHandler()).roomHandler
  },

  betChips: (user) => {
    const result = { betChipsInfo: [], timestamp: 0 }

    const seatId = self.room.parseInt(user.seatId)
    const balance = self.room.parseFloat(user.stake)
    const amount = self.room.parseFloat(user.betAmount)
    const numOfChips = self.room.parseFloat(user.numOfChips || 1)
    result.betChipsInfo.push({ seatId, balance, amount, numOfChips })

    result.timestamp = user.timestamp
    return result
  },

  getCustomRaiseGamePlayEvents1: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore
    return [
      // current user turn
      { cmd: 'game.seat', params: { 'seatId': 0, 'caption': self.raisedValue === 130.00 ? 'AllIn' : 'Raise', 'userChips': 130.00 - self.raisedValue, 'betAmout': self.raisedValue, 'userName': tutorialUsersData.userName.currentUser, 'lastAction': 'Call', 'isPlaying': true }, delay: { english: 0, hindi: 0 } },
      { cmd: 'game.potInfo', params: { 'totalPotAmount': 150.00 + self.raisedValue, 'potAmountList': [150.00], 'potAmountListRit': null, 'isRoundEnd': false }, delay: { english: 0, hindi: 0 } },
      { cmd: 'game.dealer_chat', params: { 'dealerMessage': `${tutorialUsersData.userName.currentUser} All in \u003d\u003e TotalPot: ${150 + self.raisedValue}` }, delay: { english: 1000, hindi: 1000 } }
    ]
  },

  getCustomRaiseGamePlayEvents2: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore

    return [
      // third user turn
      { cmd: 'game.user_turn', params: { 'whoseTurn': tutorialUsersData.userName.thirdUser, 'turnTime': { english: 20, hindi: 20 }, 'timerName': 'playerHandTimer' }, delay: { english: 0, hindi: 0 } },
      { cmd: 'game.wait', params: {}, delay: { english: 400, hindi: 400 } },
      { cmd: 'game.dealer_chat', params: { 'dealerMessage': `${tutorialUsersData.userName.thirdUser} Turn (20 secs)` }, delay: { english: 0, hindi: 0 } },
      { cmd: 'game.seat', params: { 'seatId': 3, 'caption': 'Call', 'userChips': 130.00 - self.raisedValue, 'betAmout': self.raisedValue, 'userName': tutorialUsersData.userName.thirdUser, 'lastAction': 'Call', 'isPlaying': true }, delay: { english: 400, hindi: 400 } },
      { cmd: 'game.potInfo', params: { 'totalPotAmount': 150.00 + (2 * self.raisedValue), 'potAmountList': [150.00 + (2 * self.raisedValue)], 'potAmountListRit': null, 'isRoundEnd': false }, delay: { english: 0, hindi: 0 } },
      { cmd: 'game.dealer_chat', params: { 'dealerMessage': `${tutorialUsersData.userName.thirdUser} Calls ${self.raisedValue} (by ${self.raisedValue}) \u003d\u003e TotalPot: ${150.00 + (2 * self.raisedValue)}` }, delay: { english: 1000, hindi: 1000 } }
    ]
  },

  getCustomRaiseGamePlayEvents3: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore

    return [
      { cmd: 'game.seatInfo', params: { 'seatResponseDataList': [{ 'seatId': 1, 'caption': 'Inuse', 'userChips': 130.00 - self.raisedValue, 'betAmout': 0, 'userName': tutorialUsersData.userName.currentUser, 'lastAction': 'Raise', 'isPlaying': true }, { 'seatId': 2, 'caption': 'Fold', 'userChips': 200.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.firstUser, 'lastAction': 'Fold', 'isPlaying': true }, { 'seatId': 3, 'caption': 'Fold', 'userChips': 200.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.secondUser, 'lastAction': 'Fold', 'isPlaying': false }, { 'seatId': 4, 'caption': 'Inuse', 'userChips': 130.00 - self.raisedValue, 'betAmout': 0, 'userName': tutorialUsersData.userName.thirdUser, 'lastAction': 'Check', 'isPlaying': true }, { 'seatId': 5, 'caption': 'Fold', 'userChips': 190.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.fourthUser, 'lastAction': 'Fold', 'isPlaying': false }], 'isGameStarted': true }, delay: { english: 0, hindi: 0 } }
    ]
  },

  handleCustomRaisePlayPotAmount: () => {
    self.room.handleExtensionResponse({ cmd: 'game.potInfo', params: { 'totalPotAmount': 150.00 + (2 * self.raisedValue), 'potAmountList': [150.00 + (2 * self.raisedValue)], 'potAmountListRit': null, 'isRoundEnd': true } })
  },

  resetPotAmountEvent: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore

    self.room.handleExtensionResponse({ cmd: 'game.potInfo', params: { 'totalPotAmount': 150 + self.raisedValue, 'previousPotAmount': 150, 'potAmountList': [], 'potAmountListRit': null, 'isRoundEnd': false } })
    self.room.fireAnimationEvent('table-move-chips-update-pot-amounts', { gamePots: [150] })
    self.room.fireAnimationEvent('game.seatInfo', { 'seatResponseDataList': [{ 'seatId': 1, 'caption': 'Inuse', 'userChips': 130.00 - self.raisedValue, 'betAmout': 0, 'userName': tutorialUsersData.userName.currentUser, 'lastAction': 'Raise', 'isPlaying': true }, { 'seatId': 2, 'caption': 'Fold', 'userChips': 200.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.firstUser, 'lastAction': 'Fold', 'isPlaying': true }, { 'seatId': 3, 'caption': 'Fold', 'userChips': 200.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.secondUser, 'lastAction': 'Fold', 'isPlaying': false }, { 'seatId': 4, 'caption': 'Inuse', 'userChips': 130.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.thirdUser, 'lastAction': 'Check', 'isPlaying': true }, { 'seatId': 5, 'caption': 'Fold', 'userChips': 190.00, 'betAmout': 0, 'userName': tutorialUsersData.userName.fourthUser, 'lastAction': 'Fold', 'isPlaying': false }], 'isGameStarted': true })
  },

  updateWinnerSeatInfo: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore
    self.room.handleExtensionResponse({ cmd: 'game.seatInfo', params: { seatResponseDataList: [{ seatId: 1, caption: 'Inuse', userChips: 200 + 80 + self.raisedValue, betAmout: 0, userName: tutorialUsersData.userName.currentUser, lastAction: 'Raise', isPlaying: true }, { seatId: 2, caption: 'Fold', userChips: 200.0, betAmout: 0, userName: tutorialUsersData.userName.firstUser, lastAction: 'Fold', isPlaying: true }, { seatId: 3, caption: 'Fold', userChips: 200.0, betAmout: 0, userName: tutorialUsersData.userName.secondUser, lastAction: 'Fold', isPlaying: false }, { seatId: 4, caption: 'Inuse', userChips: 130 - self.raisedValue, betAmout: 0, userName: tutorialUsersData.userName.thirdUser, lastAction: 'Check', isPlaying: true }, { seatId: 5, caption: 'Fold', userChips: 190.0, betAmout: 0, userName: tutorialUsersData.userName.fourthUser, lastAction: 'Fold', isPlaying: false }], isGameStarted: true } })
  },

  showCustomRaisePlayChips: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore

    self.triggerEvent({ cmd: 'game.seat', params: { 'seatId': 0, 'caption': self.raisedValue === 130.00 ? 'AllIn' : 'Raise', 'userChips': 130.00 - self.raisedValue, 'betAmout': self.raisedValue, 'userName': tutorialUsersData.userName.currentUser, 'lastAction': 'Call', 'isPlaying': true }, delay: { english: 0, hindi: 0 } })
  },

  handleTutorialEvents: ({ cmd, params }) => {
    if (cmd === 'game.show_narrator_modal') {
      self.room.fireAnimationEvent('table-show-narrator-modal')
    } else if (cmd === 'game.show_hand_strength_meter') {
      self.room.fireAnimationEvent('table-show-hand-strength-meter', params)
    } else if (cmd === 'game.show_your_seat_image') {
      self.room.fireAnimationEvent('table-show-your-seat-image', params)
      self.room.fireAnimationEvent('tutorial-table-player-show', { seatId: 0 })
    } else if (cmd === 'game.hand_strength_meter') {
      self.room.fireAnimationEvent('table-show-hand-rank', params)
    } else if (cmd === 'game.user_seats') {
      self.room.setUserList(params.userSeats)
      params.userSeats.forEach(user => {
        self.room.fireAnimationEvent('table-player-balance', self.betChips(user))
      })
      self.room.fireAnimationEvent('tutorial-table-players-visiblity', { visibility: true })
    } else if (cmd === 'game.show_review_user_ranking') {
      self.room.fireAnimationEvent('table-show-review-hand-ranking', params)
    } else if (cmd === 'game.hide_review_user_ranking') {
      self.room.fireAnimationEvent('table-hide-review-hand-ranking', params)
    } else if (cmd === 'game.show_message') {
      self.room.fireAnimationEvent('table-show-change-narrator-text', params)
    } else if (cmd === 'game.highlight_hole_cards') {
      self.room.fireAnimationEvent('table-highlight-user-cards-update', params)
    } else if (cmd === 'game.toggle_controls_button') {
      self.room.fireAnimationEvent('table-hide-tooltip')
      self.room.fireAnimationEvent('table-tutorial-toggle-control-buttons', params)
    } else if (cmd === 'game.show_tooltip') {
      self.room.fireAnimationEvent('table-show-tooltip', params)
    } else if (cmd === 'game.hide_tooltip') {
      self.room.fireAnimationEvent('table-hide-tooltip', params)
    } else if (cmd === 'game.show_arrows') {
      self.room.fireAnimationEvent('table-show-arrows', params)
    } else if (cmd === 'game.hide_arrows') {
      self.room.fireAnimationEvent('table-hide-lotties')
    } else if (cmd === 'game.show_flop_placeholder') {
      self.room.fireAnimationEvent('table-show-flop-placeholder')
    } else if (cmd === 'game.show_turn_placeholder') {
      self.room.fireAnimationEvent('table-show-turn-placeholder')
    } else if (cmd === 'game.show_river_placeholder') {
      self.room.fireAnimationEvent('table-show-river-placeholder')
    } else if (cmd === 'game.hide_placeholders') {
      self.room.fireAnimationEvent('table-hide-placeholders')
    } else if (cmd === 'game.table_placeholders_fade_out') {
      self.room.fireAnimationEvent('table-placeholders-fade-out', params.opacity)
    } else if (cmd === 'game.show_first_hand_ending_modal') {
      self.room.fireAnimationEvent('table-show-first-hand-ending-modal')
    } else if (cmd === 'game.hide_first_hand_ending_modal') {
      self.room.fireAnimationEvent('table-hide-first-hand-ending-modal')
    } else if (cmd === 'game.table_show_dealer_animation') {
      self.room.fireAnimationEvent('table-show-dealer-animation', params)
    } else if (cmd === 'game.tutorial_button_hide') {
      self.room.fireAnimationEvent('table-player-action-hide', params)
    } else if (cmd === 'game.update_hand_id') {
      self.room.setGameHandId(params.handId)
    } else if (cmd === 'game.show_tap_to_celebrate') {
      self.room.fireAnimationEvent('table-play-to-celebrate', params)
    } else if (cmd === 'game.table_show_hand_pointer') {
      self.room.fireAnimationEvent('table-show-hand-pointer', params)
    } else if (cmd === 'game.table_hide_hand_pointer') {
      self.room.fireAnimationEvent('table-hide-hand-pointer')
    } else if (cmd === 'game.table_open_player_details') {
      self.room.fireAnimationEvent('table-open-player-details', params)
    } else if (cmd === 'game.show_action_button') {
      self.room.fireAnimationEvent('table-player-tutorial-action-show', params)
      self.room.fireAnimationEvent('table-player-status', params.status)
    } else if (cmd === 'game.hide_action_button') {
      self.room.fireAnimationEvent('table-player-action-hide')
    } else if (cmd === 'game.show_call_action') {
      self.room.fireAnimationEvent('table-move-chips-bet-chips', self.betChips(params))
    } else if (cmd === 'game.show_fold_action') {
      self.room.fireAnimationEvent('table-deal-cards-dim-cards', params)
    } else if (cmd === 'game.reset_user_chips') {
      self.room.fireAnimationEvent('table-player-status', params)
      self.room.fireAnimationEvent('table-hide-block-user-chips')
    } else if (cmd === 'game.table_reset_dim_cards') {
      self.room.fireAnimationEvent('table-reset-dim-cards')
    } else if (cmd === 'game.table_toggle_hand_strength_meter') {
      self.room.fireAnimationEvent('table-toggle-hand-strength-meter', params)
    } else if (cmd === 'game.table_hide_badge_borders') {
      self.room.fireAnimationEvent('table-hide-badge-borders', params)
    } else if (cmd === 'game.show_winner_overlay') {
      self.room.fireAnimationEvent('table-show-winner-overlay', params)
    } else if (cmd === 'game.table_show_sound_button') {
      self.room.fireAnimationEvent('table-show-sound-button', params)
    } else if (cmd === 'game.show_second_hand_ending_modal') {
      self.room.fireAnimationEvent('table-show-second-hand-ending-modal')
    } else if (cmd === 'game.show_table_show_hand_ranking_arrow') {
      self.room.fireAnimationEvent('table-show-hand-ranking-arrow', params)
    } else if (cmd === 'game.show_table_dealer_button_border') {
      self.room.fireAnimationEvent('table-show-dealer-border', params)
    } else if (cmd === 'game.show_table_dealer_button_border_animation') {
      self.room.fireAnimationEvent('table-scale-dealer-border', params)
    } else if (cmd === 'game.table_show_card_preview') {
      self.room.fireAnimationEvent('table-show-card-preview', params)
    } else if (cmd === 'game.table_hide_card_preview') {
      self.room.fireAnimationEvent('table-hide-card-preview')
    } else if (cmd === 'game.table_show_hand_strength_meter_overlay') {
      self.room.fireAnimationEvent('table-show-hand-strength-meter-overlay', params)
    } else if (cmd === 'game.table_show_hand_ranking') {
      self.room.fireAnimationEvent('table-show-hand-ranking', params)
    } else if (cmd === 'game.reset_deal_cards') {
      self.room.fireAnimationEvent('table-reset-deal-cards')
    } else if (cmd === 'game.table_reset_user_turn_timing') {
      self.room.fireAnimationEvent('table-reset-user-turn-timing')
    } else if (cmd === 'game.table_handle_player_blackout') {
      self.room.fireAnimationEvent('table-handle-player-blackout', params)
    } else if (cmd === 'game.table_player_status') {
      self.room.fireAnimationEvent('table-player-status-update-tutorial', params)
    } else if (cmd === 'game.table_disable_strength_meter') {
      self.room.fireAnimationEvent('table-disable-strength-meter', params)
    } else if (cmd === 'game.table_show_player_badge_animation') {
      self.room.fireAnimationEvent('table-show-player-badge-animation', params)
    } else if (cmd === 'game.reset_raise_value') {
      self.room.fireAnimationEvent('table-player-change-raise-amount', params.raiseValue)
    } else if (cmd === 'game.reset_pot_amount') {
      self.resetPotAmountEvent()
    } else if (cmd === 'game.update_winner_seat_info') {
      self.updateWinnerSeatInfo()
    } else if (cmd === 'game.hide_all_in_triangle') {
      self.room.fireAnimationEvent('table-hide-all-in-triangle')
    } else if (cmd === 'game.show_player_chips') {
      self.showCustomRaisePlayChips()
    } else if (cmd === 'game.handle_custom_raise_play_pot_amount') {
      self.handleCustomRaisePlayPotAmount()
    } else if (cmd === 'game.reset_hand_strength') {
      self.room.fireAnimationEvent('table-reset-hand-strength')
    }
  },

  resolvingTimeout: (cmd, resolve) => {
    if (self?.tutorialTimer) {
      clearTimeout(self.tutorialTimer[cmd])
      delete self.tutorialTimer[cmd]
    }
    resolve()
  },

  handleCleverTapEvent: (event) => {
    const { tutorialMiniJourneyEvent } = self.rootStore.AppStateStore

    if (event.journeyStarted && event.journeyStarted !== tutorialMiniJourneyEvent) {
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_SCREEN_VIEW, self.rootStore.AuthStore, {
        mini_journey: event.journeyStarted
      })
      self.rootStore.AppStateStore.setTutorialMiniJourneyEvent(event.journeyStarted)
    }
  },

  triggerEvent: (event) => {
    self.handleCleverTapEvent(event)
    self.handleTutorialEvents(event)
    self.room.handleExtensionResponse(event)
  },

  handleScreenChange: (event) => {
    /** Handling states when new Screen No. comes up */
    if (event.screenNo) {
      self.rootStore.UserStore.setTutorialScreenNum(event.screenNo)
      self.rootStore.UserStore.setSkipTutorial(false)
    }
  },

  waitForPlayEvent: () => {
    // resolve previous waitForPlayEvent promise as its not required and assign a latest
    if (self.lastPlayEventResolver) {
      self.lastPlayEventResolver()
    }

    return new Promise((resolve) => {
      self.lastPlayEventResolver = resolve
    })
  },

  delayNextEvent: (event) => {
    const { appLanguage } = self.rootStore.AppStateStore
    const languagePreferred = appLanguage === AppLanguage.HINDI ? 'hindi' : 'english'
    const delay = event.delay?.[languagePreferred] || 0
    return new Promise(resolve => {
      self.tutorialTimer[event.cmd] = new Timer(() => {
        // check added so that it will not run after tutorial is closed
        if (self.rootStore?.AppStateStore?.tutorialCompleted) {
          self.resolvingTimeout(event.cmd, resolve)
        }
      }, delay)
    })
  },

  handleWinnerInfoEvents: () => {
    const { tutorialUsersData } = self.rootStore.AppStaticConfigStore
    self.room.handleExtensionResponse({
      cmd: 'game.cumulativeWinnerInfo',
      params: {
        cumulativePotAmount: 150.0 + 2 * self.raisedValue,
        cumulativePotAmountWithoutRake: 150.0 + 2 * self.raisedValue,
        winnersData: [{ userName: tutorialUsersData.userName.currentUser, seatId: 0, cumulativeProfitLoss: 80 + self.raisedValue }]
      }
    })
  },

  handleRaiseGamePlayEvents: async (gameplayNum, timestamp) => {
    const gameplayFn = `getCustomRaiseGamePlayEvents${gameplayNum}`
    const events = self[gameplayFn]()
    for (const event of events) {
      Logger.log('Tutorial: Firing Raise Gameplay Event', event, self.currentEventIndex)
      self.triggerEvent(event)

      await self.delayNextEvent(event)

      /** Break the loop of events if self.eventsStartTimestamp updated */
      if (timestamp !== self.eventsStartTimestamp) {
        break
      }

      self.handleScreenChange(event)
    }
  },

  /**
   * Looping through all of the game table events passed.
   * @param gameplay : { array of game table events }
   */
  handleGamePlayEvents: async(gameplay, timestamp) => {
    const { appLanguage } = self.rootStore.AppStateStore
    const languagePreferred = appLanguage === AppLanguage.HINDI ? 'hindi' : 'english'

    try {

      while (gameplay.length > self.currentEventIndex) {

        const event = gameplay[self.currentEventIndex]
        Logger.log('Tutorial: Firing Gameplay Event', event)
        const delay = event.delay?.[languagePreferred] || 0

        if (event.cmd === 'game.custom_raise_gameplay') {
          await self.handleRaiseGamePlayEvents(event.gameplayNum, timestamp)
        }

        if (event.cmd === 'game.custom_winner_info_event') {
          self.handleWinnerInfoEvents()
        }

        self.triggerEvent(event)

        if (event.userAction) { // wait if user action required
          await new Promise((resolve) => {
            if (delay) {
              setTimeout(resolve, delay)
            }
            self.room.attachClickEventHandler(event.userAction, resolve)
          })
          self.room.detachClickEventHandler()
        } else if (delay > 0 && !self.rootStore.UserStore.skipTutorial) {
          await self.delayNextEvent(event) // wait till current event's delay
        }

        if (!self.playingTutorial) { // if game is paused, wait untill it resumes
          await self.waitForPlayEvent()
        }

        /** Break the loop of events if  self.eventsStartTimestamp updated i.e. next or prev click */
        if (timestamp !== self.eventsStartTimestamp) {
          break
        }

        self.handleScreenChange(event)
        self.setCurrentEventIndex(self.currentEventIndex + 1)
      }
    }
    catch (err) {
      Logger.log('Tutorial: Fire Gameplay Event Error', err)
    }
  },

  /** Looping through all the events that are ongoing to pause or resume all those events
   * @param pause: { 'true' to pause and 'false' to resume all the events }
  */
  handlePauseTutorialEvents: (pause: boolean) => {
    const { tutorialTimer } = self.rootStore.PokerTables?.activeTable || {}
    if (!tutorialTimer) return

    for (const key of Object.keys(tutorialTimer)) {
      if (pause) {
        tutorialTimer?.[key]?.pause()
      } else {
        tutorialTimer?.[key]?.resume()
      }
    }
  },

  handleClearTutorialEvents: () => {
    const { tutorialTimer, clearTutorialTimer } = self.rootStore.PokerTables?.activeTable || {}
    if (!tutorialTimer) return
    for (const key of Object.keys(tutorialTimer)) {
      tutorialTimer?.[key]?.clear()
    }
    clearTutorialTimer?.()
  },

  startTutorial: () => {
    try {
      const { events } = self.rootStore.AppStaticConfigStore.tutorialConfig
      self.tutorialEvents = events
      self.currentEventIndex = 0
      self.eventsStartTimestamp = Date.now()
      self.toggleTutorialPlay(true)
      self.handleGamePlayEvents(self.tutorialEvents, self.eventsStartTimestamp)
      self.tutorialStarted = true
    } catch (error) {
      Logger.error('Tutorial: startTutorial error', error)
    }
  },

  playNextStep: () => {
    self.eventsStartTimestamp = Date.now() // this will flush the current tutorial events queue
    self.fireCommonResetEvent()

    self.currentEventIndex++ // next event index to play
    while (self.currentEventIndex < self.tutorialEvents.length) {
      const event = self.tutorialEvents[self.currentEventIndex]
      if (event.cmd === 'game.show_message') {
        break
      }
      self.fireNextEvent(event)
      self.currentEventIndex++
    }

    self.handleGamePlayEvents(self.tutorialEvents, self.eventsStartTimestamp)
  },

  playPreviousStep: () => {

    self.eventsStartTimestamp = Date.now() // this will flush the current tutorial events queue
    self.fireCommonResetEvent()

    let count = 0
    let index = self.currentEventIndex

    // find second last game.show_message event
    while (index > 0) {
      const event = self.tutorialEvents[index]

      self.fireResetEvent(event)
      if (event.cmd === 'game.show_message') {
        if (event.disablePrevious) {
          break
        }
        count++
      }

      if (event.skipPrevious) {
        count-- // if event has skipPrevious, then find one more game.show_message event
      }

      if (count === 2) break
      index--
    }

    self.currentEventIndex = index
    self.handleGamePlayEvents(self.tutorialEvents, self.eventsStartTimestamp)
  },

  toggleTutorialPlay: (value = null) => {
    self.playingTutorial = value !== null ? value : !self.playingTutorial
    self.room.fireAnimationEvent('table-tutorial-toggle-audio', { pause: !self.playingTutorial })

    if (self.playingTutorial) {
      self.lastPlayEventResolver?.() // this will end the wait of play event and start playing next events
      self.pausedManually = false // set pausedManually to false once tutorial starts playing
    }
  },

  showTooltip: (params) => {
    self.room.fireAnimationEvent('table-show-tooltip', params)
  },

  hideTooltip: () => {
    self.room.fireAnimationEvent('table-hide-tooltip')
  },

  fireNextEvent: (event: any) => {
    // don't trigger events not required in next step
    if (
      [
        'game.chating',
        'game.throw_object',
        'game.show_message',
        'game.table_show_hand_pointer',
        'game.show_table_show_hand_ranking_arrow',
        'game.user_turn',
        'game.table_show_dealer_animation',
        'game.show_table_dealer_button_border_animation',
        'game.show_table_dealer_button_border',
        'game.table_show_player_badge_animation'
      ].includes(event.cmd) ||
      event.userAction
    ) {
      return
    }

    self.triggerEvent(event)
  },

  fireResetEvent: (event: any) => {

    switch (event.cmd) {
      case 'game.show_your_seat_image':
        self.room.fireAnimationEvent('table-show-your-seat-image', event.params)
        self.room.fireAnimationEvent('tutorial-table-player-show', { seatId: 0 })
        break
      case 'game.user_seats' :
        if (event.hideOnReset) {
          self.room.fireAnimationEvent('tutorial-table-players-visiblity', { visibility: false, seatId: 1 })
          self.room.fireAnimationEvent('tutorial-table-players-visiblity', { visibility: false, seatId: 2 })
          self.room.fireAnimationEvent('tutorial-table-players-visiblity', { visibility: false, seatId: 3 })
          self.room.fireAnimationEvent('tutorial-table-players-visiblity', { visibility: false, seatId: 4 })
        }
        break
      case 'game.game_start' :
        self.room.fireAnimationEvent('table-dealer-hide')
        break
      case 'game.hole_cards' :
        self.room.fireAnimationEvent('table-reset-deal-cards')
        break
      case 'game.show_arrows' :
        self.room.fireAnimationEvent('table-hide-lotties', event.params)
        break
      case 'game.table_show_card_preview':
        self.room.fireAnimationEvent('table-hide-card-preview')
        break
      case 'game.table_toggle_hand_strength_meter':
        self.room.fireAnimationEvent('table-toggle-hand-strength-meter', { hideModal: true })
        break
      case 'game.table_show_hand_strength_meter_overlay':
        self.room.fireAnimationEvent('table-show-hand-strength-meter-overlay', { show: false })
        break
      case 'game.seat':
        self.room.handleExtensionResponse({ cmd: 'game.seat', params: { ...event.params, caption: 'Undo', _caption: event.params.caption } })
        break
      case 'game.potInfo':
        {
          const totalPotAmount = event.params.previousPotAmount
          const potAmountList = event.params.previousPotAmountList
          if (totalPotAmount === 0) {
            self.room.fireAnimationEvent('table-move-chips-reset', {})
          } else {
            self.room.handleExtensionResponse({ cmd: 'game.potInfo', params: { ...event.params, totalPotAmount, isRoundEnd: false } })
          }

          if (potAmountList) {
            self.room.fireAnimationEvent('table-move-chips-update-pot-amounts', { gamePots: potAmountList })
          }

        }
        break
      case 'game.highlight_hole_cards':
        self.room.fireAnimationEvent('table-highlight-user-cards-update', { highlights: event.params.previousHighlights })
        break
      case 'game.dealer_cards':
        {
          const round = Object.keys(event.previousParams?.dealerCards).length
          const index = [0, 3, 4][round]
          self.room.fireAnimationEvent('table-open-cards-hide', { index })
          self.room.handleExtensionResponse({ cmd: 'game.dealer_cards', params: event.previousParams })
        }
        break
      case 'game.show_flop_placeholder':
        self.room.fireAnimationEvent('table-hide-flop-placeholder')
        break
      case 'game.show_turn_placeholder':
        self.room.fireAnimationEvent('table-hide-turn-placeholder')
        break
      case 'game.show_river_placeholder':
        self.room.fireAnimationEvent('table-hide-river-placeholder')
        break
      case 'game.show_hole_cards':
        self.room.fireAnimationEvent('table-reset-deal-cards')
        self.room.handleExtensionResponse(event.holeCardsEvent)
        break
      case 'game.table_show_hand_ranking':
        self.room.fireAnimationEvent('table-show-hand-ranking', { show: false, highlight: false })
        break
      case 'game.show_winner_overlay':
        self.room.fireAnimationEvent('table-show-winner-overlay', { show: false, seatId: event.params.seatId })
        break
      case 'game.hand_strength':
        self.room.handleExtensionResponse(event)
        break
    }
  },

  fireCommonResetEvent: () => {
    self.room.fireAnimationEvent('table-tutorial-reset-audio', { pause: true })
  },

  restartTutorial: async () => {
    const { userSeats, resetGamePlay } = self.rootStore.AppStaticConfigStore.tutorialConfig
    const { userName } = self.rootStore.AppStaticConfigStore.tutorialUsersData
    const { appLanguage } = self.rootStore.AppStateStore
    const languagePreferred = appLanguage === AppLanguage.HINDI ? 'hindi' : 'english'

    self.setShowScreenBlocker(true)
    /** resetting current user stake  */
    self.room.fireAnimationEvent('table-player-balance', { betChipsInfo: [{ seatId: 0, amount: 0, balance: 200 }] })
    /** hiding all the players except current user */
    self.room.fireAnimationEvent('table-zoom-players-hide', {
      seatIds: self.room.userList.filter((users) => users.username !== userName.currentUser).map((users) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now()
    })
    self.room.setUserList(userSeats)
    self.room.setGameHandId(Date.now())
    self.setTutorialModalOpened(false)

    for (const event of resetGamePlay) {
      const delay = event.delay?.[languagePreferred] || 0

      self.handleTutorialEvents(event)
      self.room.handleExtensionResponse(event)
      if (delay > 0) {
        await new Promise((resolve) => {
          setTimeout(resolve, delay)
        })
      }
    }
    self.setShowScreenBlocker(false)
    self.startTutorial() // start tutorial
  },

  dummyTableInit: () => {
    const gameState: any = {}
    self.setShowScreenBlocker(true)
    const seatId = self.room.previousUserSeatId ?? 0

    const { userName } = self.rootStore.AppStaticConfigStore.tutorialUsersData
    const { userSeats, roomProperties } = self.rootStore.AppStaticConfigStore.tutorialConfig
    const { numberOfSeats, bigBlind, smallBlind, handId } = roomProperties

    self.room.setRoomData(self.room, roomProperties)
    self.room.setUserList(userSeats)
    self.room.setGameHandId(handId)
    self.room.setCurrentUser(userName.currentUser)

    let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
    if (self.gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
    if (self.gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
    if (self.gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6
    if (self.gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM

    gameState.gameNumberOfSeats = numberOfSeats
    gameState.gameNumberOfCards = gameNumberOfCards
    gameState.userSeated = true
    gameState.userInGame = false
    gameState.userSeatId = seatId
    gameState.userSeats = userSeats
    gameState.gameBigBlind = bigBlind
    gameState.gameSmallBlind = smallBlind
    gameState.isZoomGame = true
    gameState.isDummyTable = true
    gameState.isTutorial = true

    self.room.gameState.setState(gameState)
    self.room.fireAnimationEvent('table-init', gameState)
    self.room.fireAnimationEvent('table-hide-lotties')
    self.room.fireAnimationEvent('table-player-action-hide')
    self.room.fireAnimationEvent('table-show-hand-ranking-arrow', { show: false })
  },

  initialize: function() {
    self.dummyTableInit()
  },

  destroy: () => {
    destroy(self)
  },

  exit: function() {
    try {
      // add exit functionality
      // self.c.leaveSeat()
      self.tutorialStarted = false
    } catch (err) {}
  }
})

const pokerTableSetActions = (self) => ({
  setConnectStatus: (value: number) => {
    if (self.connectStatus !== value) self.connectStatus = value
    self.setConnected(value === CONNECT_STATUS.CONNECTED)
  },

  setInitialized: (value: boolean) => {
    if (self.initialized !== value) self.initialized = value
  },

  setReplacingTableInitialized: (value: boolean) => {
    if (self.replacingTableInitialized !== value) self.replacingTableInitialized = value
  },

  setPointsReady: (value: boolean) => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setBlocksReady: (value: boolean) => {
    if (self.blocksReady !== value) self.blocksReady = value
    if (self.blocksReady && self.replacingTableData) {
      self.changeToNewTable(self.replacingTableData)
    }
  },

  setBlocksVisible: (value: boolean) => {
    if (self.blocksVisible !== value) self.blocksVisible = value
  },

  setHideBlocker: (value: boolean) => {
    if (self.hideBlocker !== value) self.hideBlocker = value
  },

  setWillDestroy: (value: boolean) => {
    if (value !== self.willDestroy) self.willDestroy = value
  },

  setForceActive: (value: boolean) => {
    if (value !== self.forceActive) self.forceActive = value
  },

  setReplacingTable: (value: boolean) => {
    if (value !== self.isReplacingTable) self.isReplacingTable = value
  },

  setUserSeated(value: boolean) {
    if (value !== self.userSeated) self.userSeated = value
  },

  setUserAvatar(avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) {
    self.eventQueueManager.emit('model', 'table-set-user-avatar', { avatarId, activeAvatar, avatarExternalImage })
  },

  setConnected(value: boolean) {
    if (value !== self.connected) self.connected = value
  },

  setTableTabTimer(value: boolean) {
    self.userTabTimer = value
  },

  setGameId(gameId: number) {
    self.gameId = gameId
  },

  setRoom: function (room) {
    self.room = room
  },

  setIsJoiningSimilarTable(value: boolean) {
    if (value !== self.isJoiningSimilarTable) self.isJoiningSimilarTable = value
  },

  setUserKickedOut(kickedOut: boolean) {
    if (kickedOut !== self.userKickedOut) self.userKickedOut = kickedOut
  },

  setShiftingTable(isShiftingTable: boolean) {
    if (isShiftingTable !== self.isShiftingTable) self.isShiftingTable = isShiftingTable
  },

  setTableClosed(value: boolean) {
    if (value !== self.isTableClosed) self.isTableClosed = value
  },

  setTableExiting(value: boolean) {
    if (value !== self.isTableExiting) self.isTableExiting = value
  },

  setRaisedAmount(value: number) {
    if (value) self.raisedAmount = value
  },

  setShowScreenBlocker(value: boolean) {
    self.showScreenBlocker = value
  },

  setShowControllerButton(value: boolean) {
    self.showControllerButton = value
    if (!value) {
      self.hideTooltip()
    }
  },

  setTutorialModalOpened(value: boolean) {
    self.tutorialModalOpened = value
  },

  clearTutorialTimer() {
    self.tutorialTimer = {}
  },

  setCurrentEventIndex: (index: number) => {
    self.currentEventIndex = index
  },

  setPausedManually: (value: boolean) => {
    self.pausedManually = value
  }

})

const pokerTableViews = (self) => ({
  get tableIndex() {
    return self.rootStore.PokerTables?.openTables?.findIndex((table) => table.roomId === self.roomId)
  },

  get isAlive() {
    return isAlive(self) && !self.isDetached
  },

  get c(): DummyRoomHandler {
    return self.room
  },

  get isReady() {
    return isAlive(self) && self.connected && self.initialized && self.pointsReady && self.hideBlocker
  },

  get isTutorial() {
    return LOBBY_ID.TUTORIAL === self.lobbyId
  },

  get raisedValue() {
    return self.raisedAmount
  },

  get showingBlocker() {
    return self.showScreenBlocker
  },

  get currentTheme(): CurrentTheme {
    const { backCardType, frontCardType } = self.rootStore.PokerTables.pokerTableSettings.currentTheme
    return {
      backgroundType: 'tutorialBackground1',
      deskType: 'tutorialDesk1',
      backCardType,
      frontCardType
    }
  },

  get isActive() {
    return isAlive(self) &&
      self.rootStore.PokerTables.isFocused && // If we want to force game table to be active, this flag takes over
      (
        self.forceActive ||
        // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
        self.rootStore.PokerTables.activeTable === self
      )
  },

  get isLeaderboardEnabled() {
    return false
  },

  get leaderboardData() {
    return null
  },

  get tableLbConfig() {
    return {
      lbRankDelta: 3,
      tableMessageEnabled: false,
      tableMessageInterval: 60000,
      tableNudgeEnabled: false,
      tableNudgeInterval: 60000,
      ceilCoins: false
    }
  }

})

const pokerTableLeaderboardActions = (self) => ({

  setLbCurrentRank: (value: number) => {
    self.lbCurrentRank = value
  },

  setLbWinnerData: (value: ObjectType | null) => {
    self.lbWinnerData = value
  },

  setLeaderboardData: (value: ObjectType | null) => {
    self.leaderboardData = value
  }

})

export const PokerTableViewTutorialModel = types
  .model('PokerTableViewTutorial')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .volatile(pokerTableLeaderboardState)
  .actions(pokerTableModelHooks)
  .actions(pokerTableSetActions)
  .actions(pokerTableLeaderboardActions)
  .views(pokerTableViews)

export type PokerTableViewTutorial = Instance<typeof PokerTableViewTutorialModel>

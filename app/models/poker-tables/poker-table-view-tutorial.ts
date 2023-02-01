import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'

import { DummyRoomHandler } from '@services'
import { CONNECT_STATUS, GAME_ID, LOBBY_ID, NUMBER_OF_CARDS } from '@constants'
import { Logger, Timer, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { roomManager } from '../../services/connector-dummy/room-manager'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'

const pokerTableProps = {
  roomId: types.string,
  gameId: types.integer,
  id: types.identifier,
  lobbyId: types.integer,
  uniquePlayerId: types.integer,
  zoomConfigId: types.integer,
  startingPlayerChips: types.frozen(0),
  isSitOutDummyTable: types.optional(types.boolean, false),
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
  numberOfSeats: 0,
  isTableExiting: false,
  raisedAmount: 20,
  showNextButton: true,
  showPauseButton: true,
  pauseGameplay: false,
  playingTutorial: false,
  tutorialTimer: {},
  currentUserTurnTimer: {},
  tutorialModalOpened: false,
  pausedManually: false,
  resetTable: false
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

  replacingTableData: null,
})

const pokerTableModelHooks = (self) => ({
  afterAttach: () => {
    self.initializeDummyConnector()
  },

  beforeDetach: () => {
    try {
      Logger.log(`PokerTableViewNew::beforeDetach, roomId: ${self.roomId}`)
      roomManager.deleteRoom(self.uniquePlayerId)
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

    result.betChipsInfo.push({ seatId, balance })
    result.timestamp = user.timestamp

    return result
  },

  handleTutorialEvents: ({ cmd, params }) => {
    if (cmd === 'game.show_narrator_modal') {
      self.room.fireAnimationEvent('table-show-narrator-modal')
    } else if (cmd === 'game.show_hand_strength_meter') {
      self.room.fireAnimationEvent('table-show-hand-strength-meter', params)
    } else if (cmd === 'game.show_your_seat_image') {
      self.room.fireAnimationEvent('table-show-your-seat-image', params)
    } else if (cmd === 'game.hand_strength_meter') {
      self.room.fireAnimationEvent('table-show-hand-rank', params)
    } else if (cmd === 'game.user_seats') {
      self.room.setUserList(params.userSeats)
      params.userSeats.forEach(user => {
        self.room.fireAnimationEvent('table-player-balance', self.betChips(user))
      })
    } else if (cmd === 'game.show_review_user_ranking') {
      self.room.fireAnimationEvent('table-show-review-hand-ranking', params)
    } else if (cmd === 'game.hide_review_user_ranking') {
      self.room.fireAnimationEvent('table-hide-review-hand-ranking', params)
    } else if (cmd === 'game.show_message') {
      self.room.fireAnimationEvent('table-show-change-narrator-text', params)
    } else if (cmd === 'game.highlight_hole_cards') {
      self.room.fireAnimationEvent('table-highlight-user-cards-update', params)
    } else if (cmd === 'game.toggle_next_button') {
      self.room.fireAnimationEvent('table-tutorial-toggle-next-button', params)
    } else if (cmd === 'game.show_tooltip') {
      self.room.fireAnimationEvent('table-show-tooltip', params)
    } else if (cmd === 'game.hide_tooltip') {
      self.room.fireAnimationEvent('table-hide-tooltip', params)
    } else if (cmd === 'game.show_arrows') {
      self.room.fireAnimationEvent('table-show-arrows')
    } else if (cmd === 'game.hide_arrows') {
      self.room.fireAnimationEvent('table-hide-arrows')
    } else if (cmd === 'game.show_flop_placeholder') {
      self.room.fireAnimationEvent('table-show-flop-placeholder')
    } else if (cmd === 'game.show_turn_placeholder') {
      self.room.fireAnimationEvent('table-show-turn-placeholder')
    } else if (cmd === 'game.show_river_placeholder') {
      self.room.fireAnimationEvent('table-show-river-placeholder')
    } else if (cmd === 'game.hide_placeholders') {
      self.room.fireAnimationEvent('table-hide-placeholders')
    } else if (cmd === 'game.show_first_hand_ending_modal') {
      self.room.fireAnimationEvent('table-show-first-hand-ending-modal')
    } else if (cmd === 'game.hide_first_hand_ending_modal') {
      self.room.fireAnimationEvent('table-hide-first-hand-ending-modal')
    } else if (cmd === 'game.show_dealer_animation') {
      self.room.fireAnimationEvent('table-animate-dealer')
    } else if (cmd === 'game.toggle_pause_gameplay_button') {
      self.room.fireAnimationEvent('table-toggle-pause-gameplay', params)
    } else if (cmd === 'game.tutorial_button_hide') {
      self.room.fireAnimationEvent('table-player-action-hide', params)
    }
  },

  resolvingTimeout: (cmd, resolve) => {
    if (self?.tutorialTimer) {
      clearTimeout(self.tutorialTimer[cmd])
      delete self.tutorialTimer[cmd]
    }
    resolve()
  },

  resolvingCurrentUserTimeout: (cmd, resolve) => {
    clearTimeout(self.currentUserTurnTimer[cmd])
    delete self.currentUserTurnTimer[cmd]
    resolve()
  },

  /**
   * Looping through all of the game table events passed.
   * @param gameplay : { array of game table events }
   */
  handleGamePlayEvents: async(gameplay) => {
    const { tutorialInHindi } = self.rootStore.AppStateStore
    const languagePreferred = tutorialInHindi ? 'hindi' : 'english'
    for (const event of gameplay) {
      const delay = event.delay?.[languagePreferred] || 0

      /** Break the loop if user exits from tutorial */
      if (self.tableExiting) {
        break
      }

      if (event.cmd === 'game.custom_gameplay') {
        await new Promise((resolve, reject) => self.raiseGamePlay(resolve, reject))
      }

      self.handleTutorialEvents(event)
      self.room.handleExtensionResponse({ ...event, params: { ...event.params, tutorialLanguage: languagePreferred } })

      /** Handling all the delay of events */
      if (delay === Number.MAX_VALUE || self.pauseGameplay) {
        await new Promise((resolve, reject) => {
          self.room.attachClickEventHandler(resolve)
        })
        self.room.detachClickEventHandler()

      } else if (event.userActionRequired) {
        await new Promise((resolve) => {
          self.currentUserTurnTimer[event.cmd] = new Timer(() => self.resolvingCurrentUserTimeout(event.cmd, resolve), delay)
          if (!event.waitForTimeToEnd) {
            self.room.attachClickEventHandler(resolve)
          }
        })
        self.room.detachClickEventHandler()
      } else if (delay > 0 && !self.rootStore.UserStore.skipTutorial) {
        await new Promise(resolve => {
          self.tutorialTimer[event.cmd] = new Timer(() => self.resolvingTimeout(event.cmd, resolve), delay)
          self.room.attachNextEventHandler(resolve)
        })
        self.room.detachNextEventHandler()
      }

      /** Handling states when new Screen No. comes up */
      if (event.screenNo) {
        self.rootStore.UserStore.setTutorialScreenNum(event.screenNo)
        self.rootStore.UserStore.setSkipTutorial(false)
      }
    }
  },

  raiseGamePlay: async (resolve, reject) => {
    try {
      const { tutorialUsersData } = self.rootStore.AppStaticConfigStore

      const gameplay = [
        // current user turn
        { cmd: 'game.seat', params: { "seatId": 0, "caption": self.raisedValue === 130.00 ? "AllIn" : "Raise", "userChips": 130.00 - self.raisedValue, "betAmout": self.raisedValue, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00 + self.raisedValue, "potAmountList": [150.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} All in \u003d\u003e TotalPot: ${150 + self.raisedValue}` }, delay: { english: 1000, hindi: 1000 }, },
        { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
        { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
        { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 100, hindi: 100 }, },

        // first user turn
        { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 }, },
        { cmd: 'game.show_message', params: { text: { english: 'Rahul <color><yellow>Calls.<color>', hindi: "राहुल <color><yellow>'Call'<color> करता है ।" }, sound: { english: 'H1D19English', hindi: 'H1D19Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 18 },
        { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 130.00 - self.raisedValue, "betAmout": self.raisedValue, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00 + (2 * self.raisedValue), "potAmountList": [150.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls ${self.raisedValue} (by ${self.raisedValue}) \u003d\u003e TotalPot: ${150.00 + (2 * self.raisedValue)}` }, delay: { english: 1500, hindi: 1500 } },

        { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00 + (2 * self.raisedValue), "potAmountList": [150.00 + (2 * self.raisedValue)], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 2500, hindi: 2500 }, },
        { cmd: 'game.show_message', params: { text: { english: "Now the final stage, <color><yellow>'the Showdown'<color> takes place. Both the players have to show their cards.", hindi: "अब खेल का अंतिम चरण, <color><yellow>'शो डाउन' (Showdown)<color> शुरू होता है जिसमें दोनों खिलाड़ियों को अपने पत्ते दिखाने होते हैं।" }, sound: { english: 'H1D20English', hindi: 'H1D20Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 19 },
        { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Mucks ` }, delay: { english: 0, hindi: 0 }, },

        { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 130.00 - self.raisedValue, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Raise", "isPlaying": true }, { "seatId": 2, "caption": "Calls", "userChips": 130.00 - self.raisedValue, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.show_hole_cards', params: { "userCardListMap": { "2": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "DIAMONDS", "value": "TEN" }] } }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Show Cards  [QH, 10D]` }, delay: { english: 8000, hindi: 8000 }, },

        { cmd: 'game.show_message', params: { text: { english: "Rahul has <color><yellow>Q & 10<color>, which makes a <color><yellow>Straight<color>, but <color><yellow>your Flush is a much stronger combination<color> so you win this hand. ", hindi: "राहुल के पास <color><yellow>'Q' और '10'<color> हैं जो  एक <color><yellow>'स्ट्रेट' (Straight)<color> होता है। लेकिन आपके पास <color><yellow>'फ्लश'<color> है जो एक अधिक मजबूत <color><yellow>Combination<color> है। इसलिए आप ये <color><yellow>'हैंड'<color> जीत जाते हैं।" }, sound: { english: 'H1D21English', hindi: 'H1D21Hindi' } }, delay: { english: 5000, hindi: 6000 }, screenNo: 20 },
        { cmd: 'game.dealer_chat', params: { "dealerMessage": `Winner-Info: ${tutorialUsersData.userName.currentUser} Actual: ${80 + (self.raisedValue)} From Pot: ${150.00 + (2 * self.raisedValue)} with Two Pair: Pair of 12 and 7` }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.hide_placeholders', params: {}, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.cumulativeWinnerInfo', params: { "cumulativePotAmount": 150.00 + (2 * self.raisedValue), "cumulativePotAmountWithoutRake": 150.00 + (2 * self.raisedValue), "winnersData": [{ "userName": tutorialUsersData.userName.currentUser, "seatId": 0, "cumulativeProfitLoss": 80 + (self.raisedValue) }] }, delay: { english: 0, hindi: 0 }, },
        { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": self.raisedValue === 130.00 ? 150.00 + (2 * self.raisedValue) : 80 + 150.00 + (2 * self.raisedValue), "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Raise", "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 130 - self.raisedValue, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }], "isGameStarted": true }, delay: { english: 2500, hindi: 4500 }, },
      ]
      await self.handleGamePlayEvents(gameplay)
      resolve()
    } catch (err) {
      Logger.error("Error in parsing custom raise events")
      reject(err)
    }
  },

  playTutorial: async () => {
    try {
      self.setPlayingTutorial(true)
      self.setTableExiting(false)
      const { events } = self.rootStore.AppStaticConfigStore.tutorialConfig
      await self.handleGamePlayEvents(events)
    } catch (error) {
      Logger.error('Error in handling gameplay events', error)
    } finally {
      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_COMPLETED_IT, self.rootStore.AuthStore, {
        screenNumber: self.rootStore.UserStore.tutorialScreenNo
      })
      self.rootStore.AppStateStore.setTutorialClosed(false)
      self.rootStore.AppStateStore.setStartTutorialVisible(false)
      self.rootStore.UserStore.setTutorialScreenNum(0)
      self.room.fireAnimationEvent('table-close-tutorial', {})
      self.setPlayingTutorial(false)
    }
  },

  resetGameplay: async () => {
    const { resetGamePlay } = self.rootStore.AppStaticConfigStore.tutorialConfig
    const { tutorialInHindi } = self.rootStore.AppStateStore
    const languagePreferred = tutorialInHindi ? 'hindi' : 'english'
    for (const event of resetGamePlay) {
      const delay = event.delay?.[languagePreferred] || 0

      self.handleTutorialEvents(event)
      self.room.handleExtensionResponse({ ...event, params: { ...event.params, tutorialLanguage: languagePreferred } })
      if (delay > 0) {
        await new Promise((resolve) => {
          setTimeout(resolve, delay)
        })
      }
    }
  },

  dummyTableInit: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const gameState: any = {}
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
    self.room.fireDataEvent('table-init', gameState)
    self.room.fireAnimationEvent('table-init', gameState)
    self.room.fireAnimationEvent('table-show-narrator-modal')
  },

  initialize: flow(function* () {
    self.dummyTableInit()
  }),

  destroy: () => {
    destroy(self)
  },

  exit: flow(function*() {
    try {
      // add exit functionality
      // self.c.leaveSeat()
    } catch (err) {}
  }),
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

  setUserAvatar(avatarId: number) {
    self.eventQueueManager.emit('model', 'table-set-user-avatar', avatarId)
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

  setNumberOfSeats(value: number) {
    if (value !== self.numberOfSeats) self.numberOfSeats = value
  },

  setTableExiting(value: boolean) {
    if (value !== self.isTableExiting) self.isTableExiting = value
  },

  setRaisedAmount(value: number) {
    if (value) self.raisedAmount = value
  },

  setResetTable(value: boolean) {
    self.resetTable = value
  },

  setShowNextButton(value: boolean) {
    self.showNextButton = value
  },

  setShowPauseButton(value: boolean) {
    self.showPauseButton = value
  },

  setPauseGameplay(value: boolean) {
    self.pauseGameplay = value
  },

  setPlayingTutorial(value: boolean) {
    self.playingTutorial = value
  },

  setTutorialModalOpened(value: boolean) {
    self.tutorialModalOpened = value
  },

  setPausedManually(value: boolean) {
    self.pausedManually = value
  }
})

const pokerTableViews = (self) => ({
  get tableIndex() {
    return self.rootStore.PokerTables?.openTables?.findIndex((table) => table.roomId === self.roomId)
  },

  get isAlive() {
    return isAlive(self)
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

  get tableExiting() {
    return self.isTableExiting
  },

  get raisedValue() {
    return self.raisedAmount
  },

  get resettingTable() {
    return self.resetTable
  },

  get isActive() {
    return (
      isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isFocused && // If we want to force game table to be active, this flag takes over
      (self.forceActive ||
        // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
        self.rootStore.PokerTables.activeTable === self)
    )
  },

})

export const PokerTableViewTutorialModel = types
  .model('PokerTableViewTutorial')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .actions(pokerTableModelHooks)
  .actions(pokerTableSetActions)
  .views(pokerTableViews)

export interface PokerTableViewTutorial extends Instance<typeof PokerTableViewTutorialModel> {}

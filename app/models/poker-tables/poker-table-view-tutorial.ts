import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'
import { DummyRoomHandler } from '@services'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { CONNECT_STATUS, GAME_ID, NUMBER_OF_CARDS } from '@constants'
import { roomManager } from '../../services/connector-dummy/room-manager'
import { delay, Logger } from '@utils'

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

  initializeDummyConnector: () => {
    self.initializeRoom()
    self.setConnectStatus(CONNECT_STATUS.CONNECTED)
  },

  initializeRoom: () => {
    self.room = roomManager.createRoom(self.uniquePlayerId, self.roomId, new DummyRoomHandler()).roomHandler
  },

  playTutorial: async() => {
    try {   
      const { events } = self.rootStore.AppStaticConfigStore.tutorialConfig
      for (const event of events) {
        self.room.handleExtensionResponse(event)
        if(event.userActionRequired){
          await new Promise(resolve => {
            setTimeout(resolve, event.delay)
            self.room.attachClickEventHandler(resolve)
          }) 
        }
        else {
          await delay(event.delay)
        }
      }
    }catch(error){
      Logger.error("Error in handling events", error)
    }
    finally{
      self.room.detachClickEventHandler()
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
    self.room.fireDataEvent('table-init', gameState)
    self.room.fireAnimationEvent('table-init', gameState)
    
    self.playTutorial()
  },

  initialize: flow(function* () {
    self.dummyTableInit()
  }),

  destroy: () => {
    destroy(self)
  },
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
})

const pokerTableViews = (self) => ({
  get c(): DummyRoomHandler {
    return self.room
  },

  get isReady() {
    return isAlive(self) && self.connected && self.initialized && self.pointsReady && self.hideBlocker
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

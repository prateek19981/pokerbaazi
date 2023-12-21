import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'
import { joinedZoomLobby, RoomHandler, roomManager, SfsConnector, joinRoomQueue, shouldRefreshToken, ApiService } from '@services'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { Logger } from '@baazi-games/rn-services-logger'
import { config } from '@config'
import {
  CONNECT_STATUS,
  GAME_ID,
  GameVariantsCards,
  LOBBY_ID,
  LOBBY_QUIT_REASON,
  NUMBER_OF_CARDS,
  ROOM_JOIN_ERROR,
  TABLE_QUIT_REASON,
  COIN_TYPE,
} from '@constants'
import { sfsLoginDetails } from '../../services/connector-sfs/sfs-login-details'
import { BUY_IN_OPTIONS } from './poker-table-main'
import { getFirebaseInstance } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { PokerModalUserInfoUtils } from '../../screens/poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils'

const pokerTableProps = {
  roomId: types.string,
  serverAddress: types.string,
  gameId: types.integer,
  id: types.identifier,
  lobbyId: types.integer,
  uniquePlayerId: types.integer,
  zoomConfigId: types.optional(types.integer, 0),
  startingPlayerChips: types.optional(types.integer, 0),
  isSitOutDummyTable: types.optional(types.boolean, false),
  isDummy: types.optional(types.boolean, false),
  coinTypeId: types.optional(types.integer, COIN_TYPE.CASH),
  numberOfSeats: types.number
}

const pokerTableInstances = () => ({
  connector: SfsConnector,
  room: RoomHandler,
})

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
  shiftSeatsProgress: 0,

  isTableExiting: false,
  isDetached: false,
  pingDisconnect: false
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
    if (self.isDummy) {
      self.initializeDummyConnector()
    } else {
      self.initializeConnector()
    }
  },

  beforeDetach: () => {
    try {
      Logger.log(`PokerTableViewNew::beforeDetach, roomId: ${self.roomId}`)
      roomManager.deleteRoom(self.uniquePlayerId)
      self.connector?.removeListener('disconnected', self.disconnectedListener)
      self.connector?.removeListener('connection_failed', self.disconnectedListener)
      self.connector?.removeListener('login_success', self.connectedListener)
      self.connector?.removeListener('room_join_error', self.roomJoinFailureListener)
      self.connector?.removeListener('server-ping', self.serverPingListener)
      self.room?.removeListener('auto_quit_table', self.quitTableListener)
      self.room?.removeListener('zoom-lobby-player-status', self.sitOutListener)
      self.isDetached = true
    } catch (e) {
      Logger.log(`Error while detaching ${self.roomId} : ${e}`)
    }
  },

  initializeConnector: () => {
    self.isDummy = false
    self.serverAddress = self.serverAddress.split(';')[0]
    self.connector = config.SFS_SERVER.address === self.serverAddress ? self.env.getSfsLobbyConnector() : self.env.getSfsConnector(self.serverAddress)
    if (config.SFS_SERVER.address === self.serverAddress && !self.env.sfsConnector[self.serverAddress]) {
      self.env.sfsConnector[self.serverAddress] = self.env.getSfsLobbyConnector()
    }
    self.initializeRoom()
    if (!self.connector?.listeners('connected').length) {
      self.connector.on('disconnected', self.disconnectedListener)
      self.connector.on('login_success', self.connectedListener)
      self.connector.on('room_join_error', self.roomJoinFailureListener)
      self.connector.on('server-ping', self.serverPingListener)
    }
    if (!self.room.listeners('auto_quit_table').length) {
      self.room.on('auto_quit_table', self.quitTableListener)
    }
    if (!self.room.listeners('zoom-lobby-player-status').length) {
      self.room.on('zoom-lobby-player-status', self.sitOutListener)
    }
  },

  initializeDummyConnector: () => {
    self.initializeRoom()
    self.room.on('zoom-lobby-player-status', self.sitOutListener)
    self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    self.dummyTableInit()
  },

  initializeRoom: () => {
    self.room = roomManager.createRoom(self.uniquePlayerId, self.roomId, new RoomHandler()).roomHandler
  },

  dummyTableInit: () => {
    const gameState:any = {}
    const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
    if (!zoomLobbyProperties) {
      return
    }
    const seatId = self.room.previousUserSeatId ?? 0
    const userSeats = [
      {
        seatId,
        userId: self.rootStore.AuthStore.userId,
        avatarId: self.rootStore.AuthStore.avatarId,
        username: sfsLoginDetails.username,
        stake: self.startingPlayerChips,
        level: '',
        device: '',
        location: '',
        state: self.isSitOutDummyTable ? 'sitOut' : 'none',
        cards: [],

      }]

    let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
    if (self.gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
    if (self.gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
    if (self.gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6
    if (self.gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM

    gameState.gameNumberOfSeats = zoomLobbyProperties.gameNumberOfSeats
    gameState.gameNumberOfCards = gameNumberOfCards
    gameState.userSeated = true
    gameState.userInGame = false
    gameState.userSeatId = seatId
    gameState.userSeats = userSeats
    gameState.gameBigBlind = zoomLobbyProperties.bigBlind
    gameState.gameSmallBlind = zoomLobbyProperties.smallBlind
    gameState.isZoomGame = true
    gameState.isDummyTable = true
    gameState.isTutorial = false

    self.room.gameState.setState(gameState)
    self.room.fireAnimationEvent('table-init', gameState)
    if (self.isSitOutDummyTable) {
      const reJoin = { isAutoSitout: false }
      self.sitOutAmount = self.startingPlayerChips
      self.sitOutRefId = self.uniquePlayerId
      if (self.startingPlayerChips === 0) {
        reJoin.isAutoSitout = true
        self.room.gameState.updateGameState('table-update-auto-sitout-status', reJoin)
        const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
        const zoomBuyIn = {
          smallBlind: zoomLobbyProperties.smallBlind,
          bigBlind: zoomLobbyProperties.bigBlind,
          tableId: self.id,
          maxBuyIn: zoomLobbyProperties.maxBuyIn,
          minBuyIn: zoomLobbyProperties.minBuyIn,
          roomName: zoomLobbyProperties.lobbyName,
          serverAddress: zoomLobbyProperties.lobbyAddress,
          sitOutRefId: self.sitOutRefId
        }
        const gameState: any = {}

        gameState.gameTableMessagesDetails = {
          id: 299,
          message: 'You need to add more chips to the table in order to continue.',
          timestamp: null,
        }
        gameState.zoomBuyIn = zoomBuyIn
        // gameState.gameHandId = this.parseInt(this.gameHandId)

        // Show no balance message
        self.room.fireAnimationEvent('table-common-message-show', gameState)
      }
      self.room.fireAnimationEvent('table-rejoin-show', reJoin)
    } else {
      self.room.fireAnimationEvent('table-show-finding-opponents', { timestamp: null })
    }
  },

  connectedListener: () => {
    if (isAlive(self)) {
      self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      self.setPingDisconnect(false)
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    }
  },

  disconnectedListener: flow(function*(reason) {
    if (isAlive(self)) {
      try {
        Logger.log(`Disconnected listener ${self.serverAddress} - ${reason}`)
        self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
        if (reason !== "reconnect") {
          self.rootStore.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(true)
          self.connector.connected = false
          !self.isZoom && self.connector.onReconnect()
        } else {
          Logger.log(`Going to refresh token`)
          const refreshToken = yield shouldRefreshToken()
          Logger.log(`Is token refreshing`, refreshToken)
          const firebaseIdToken = yield getFirebaseInstance().auth().currentUser?.getIdToken(refreshToken)
          Logger.log(`Firebase token value - `, firebaseIdToken)
          if (refreshToken) ApiService.getInstance().setAuthToken(firebaseIdToken)
          if (firebaseIdToken) {
            Logger.log(`Going to connect again with new firebaseIdToken, does connector exist? -`, !!self.connector)
            self.connector.initSFS(self.rootStore.AuthStore.userNickname, firebaseIdToken, true)
          }
        }
      } catch (e) {
        Logger.error(JSON.stringify(e), 'Disconnected Listener error')
      }
    }
  }),

  roomJoinFailureListener: (data) => {
    if (isAlive(self) && data.roomName === self.roomId) {
      Logger.log(`RoomJoinFailure - ${JSON.stringify(data)} - initialized - ${self.initialized}`)
      joinRoomQueue.roomJoinAcknowledgement(self.roomId)
      if (data.errorCode === ROOM_JOIN_ERROR.ALREADY_JOINED) {
        if (!self.initialized) {
          // Case - for handling reopening of tables when user clicks on Try Again
          // We usually setRoomData when room joining is success
          // But in some cases there are scenarios where room
          // join is failed due to room already joined error
          // and roomData is not set
          // Example - Three opened tables two belongs to cash-1 server and one belongs to cash-0
          // There is some issue in cash-0 server due to which user sees reconnecting blocker
          // and clicks on Try Again, which will try to open the joined tables again, and
          // we will get `already joined` error and in this case roomData won't be already set
          if (!self.room.roomData) {
            self.room.setRoomData(self.connector.sfs, self.connector.sfs.getRoomByName(self.roomId), self.serverAddress)
          }
          self.room.initRequest()
        }
      } else {
        self.setInitialized(true)
        const playerHide = { timestamp: null, seatId: 0 }
        const hideState = { timestamp: null }
        const seatId = self.room.userList.find(user => user.username === sfsLoginDetails.username)?.seatId
        if (seatId) {
          playerHide.seatId = seatId
        }
        const tableGameState = self.room.gameState
        tableGameState.setState({ userInGame: false, userSeated: false, gameNumberOfSeats: 6, gameNumberOfCards: 2 })
        self.room.fireAnimationEvent('table-common-message-modal-hide', hideState)
        self.room.fireAnimationEvent('table-player-hide', playerHide)
        self.room.fireAnimationEvent('table-rejoin-hide', hideState)
        self.room.fireAnimationEvent('table-post-blinds-hide', hideState)
        self.room.fireAnimationEvent('table-closed', {})
      }
    }
  },

  serverPingListener: ({ pingDropped } : {pingDropped: boolean}) => {
    self.setPingDisconnect(pingDropped)
  },

  quitTableListener: (data) => {
    if (isAlive(self)) {
      // Player removal handled in sitOutListener for TABLE_QUIT_REASON.DUE_TO_BUST_OUT  and TABLE_QUIT_REASON.DUE_TO_SITOUT
      // sometimes zoomlobby.player_status comes before quit table event

      try {
        if (data.isSuccess) {
          self.room.fireAnimationEvent('table-player-tab-cards-hide', { timestamp: null })
          self.room.fireAnimationEvent('table-dealer-hide', { timestamp: null })

          if (data.code === TABLE_QUIT_REASON.DUE_TO_FOLD) {
            const currentUserName = sfsLoginDetails.username
            self.room.fireAnimationEvent('table-zoom-players-hide', {
              seatIds: self.room.userList
                .filter((users) => users.username !== currentUserName)
                .map((users) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now(),
            })
            self.room.setUserList(self.room.userList
              .filter((users) => users.username === currentUserName))
            self.room.fireAnimationEvent('table-reset', {
              timestamp: null,
            })
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_SHUFFLING) {
            const currentUserName = sfsLoginDetails.username
            self.room.fireAnimationEvent('table-zoom-players-hide', {
              seatIds: self.room.userList
                .filter((users) => users.username !== currentUserName)
                .map((users) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now(),
            })
            self.room.setUserList(self.room.userList
              .filter((users) => users.username === currentUserName))
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_PLAYER_REQUEST) {
            self.room.setUserList([])
          } else if ([TABLE_QUIT_REASON.DUE_TO_TABLE_EXPIRATION, TABLE_QUIT_REASON.DUE_TO_DISABLED_CONFIG_ID].includes(data.code)) {
            const playerHide = { timestamp: null, seatId: 0 }
            const seatId = self.room.userList.find(user => user.username === sfsLoginDetails.username)?.seatId
            if (seatId) {
              playerHide.seatId = seatId
            }
            const tableGameState = self.room.gameState
            tableGameState.setState({ userInGame: false, userSeated: false })
            self.room.fireAnimationEvent('table-hide-finding-opponents', { timestamp: null })
            self.room.fireAnimationEvent('table-player-hide', playerHide)
            self.room.fireAnimationEvent('table-rejoin-hide', { isAutoSitout: false })
            self.room.fireAnimationEvent('table-closed', {})
            self.room.setUserList([])
          }

          self.rootStore.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
          self.room.setSeatAnimShown(false)
          if (self.rootStore.PokerTables?.openTables?.length === 0) {
            self.rootStore.PokerTables.setJoinSimilarInProgress(false)
          }
          if (![TABLE_QUIT_REASON.DUE_TO_TABLE_EXPIRATION, TABLE_QUIT_REASON.DUE_TO_PLAYER_REQUEST, TABLE_QUIT_REASON.DUE_TO_DISABLED_CONFIG_ID, TABLE_QUIT_REASON.DUE_TO_SITOUT].includes(data.code)) {
            self.room.fireAnimationEvent('table-show-finding-opponents', { timestamp: null })
          }
        }
      } catch (e) {
        Logger.log(`Error in auto quit - ${e}`)
      }
    }
  },

  sitOutListener: (data) => {
    if (isAlive(self)) {
      const currentUserName = sfsLoginDetails.username
      Logger.log('sitOutListener currentUserName', currentUserName)
      Logger.log('sitOutListener data', data)
      Logger.log('sitOutListener self.room.userList', self.room?.userList)
      const currentUser = data.respList.find(user => user.playerName === currentUserName)
      if (currentUser) {
        self.sitOutRefId = currentUser.id
        const currentUserFromList = self.room.userList.find(user => user.username === currentUserName)
        const seatId = currentUserFromList?.seatId ?? 0
        if (currentUser.caption === 'Sitout') {
          Logger.log('sitOutListener caption is sitout')
          self.room.setSeatAnimShown(false)
          self.room.fireAnimationEvent('table-reset', { timestamp: null })
          self.room.fireAnimationEvent('table-dealer-hide', { timestamp: null })
          self.room.fireAnimationEvent('table-player-extra-timer-hide', {})
          self.room.fireAnimationEvent('table-player-hand-strength-meter-hide', {})
          self.room.fireAnimationEvent('table-player-tab-cards-hide', { timestamp: null })
          self.room.fireAnimationEvent('table-player-tab-timer-hide', { timestamp: null })
          self.room.fireAnimationEvent('table-hide-finding-opponents', { timestamp: null })
          self.room.fireAnimationEvent('table-zoom-players-hide', {
            seatIds: self.room.userList
              .filter((users) => users.username !== currentUserName)
              .map((users) => users.seatId),
            userWasSeated: false,
            timestamp: Date.now(),
          })
          self.room.setUserList(self.room.userList
            .filter((users) => users.username === currentUserName))
          const tableGameState = self.room.gameState
          tableGameState.replaceZoomGameState()
          self.roomId = String(self.uniquePlayerId)
          roomManager.replaceRoomId(self.uniquePlayerId, self.uniquePlayerId)
          const reJoin = { isAutoSitout: false }
          const result: any = {
            status: 'sitOut',
            seatId,
            timestamp: null,
          }
          self.room.fireAnimationEvent('table-player-status', result)

          // In Case of topUp
          if (currentUserFromList && currentUser.playerChips !== currentUserFromList.stake) {
            const userBalanceDetails = { betChipsInfo: [], timestamp: null }
            userBalanceDetails.betChipsInfo = [{
              balance: currentUser.playerChips,
              seatId,
            }]
            self.room.fireAnimationEvent('table-player-balance', userBalanceDetails)
            self.room.fireAnimationEvent('table-top-up-show-status', { topUpMessage: 'Topup Successful' })
            self.room.setUserList([{ ...currentUserFromList, stake: currentUser.playerChips }])
          }

          self.sitOutAmount = currentUser.playerChips
          if (currentUser.playerChips === 0) {
            reJoin.isAutoSitout = true
            self.room.gameState.updateGameState('table-update-auto-sitout-status', reJoin)
            const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
            const zoomBuyIn = {
              smallBlind: zoomLobbyProperties.smallBlind,
              bigBlind: zoomLobbyProperties.bigBlind,
              tableId: self.id,
              maxBuyIn: zoomLobbyProperties.maxBuyIn,
              minBuyIn: zoomLobbyProperties.minBuyIn,
              roomName: zoomLobbyProperties.lobbyName,
              serverAddress: zoomLobbyProperties.lobbyAddress,
              sitOutRefId: self.sitOutRefId,
              prevUniquePlayerId: self.uniquePlayerId,
              lobbyId: self.lobbyId
            }
            const gameState: any = {}

            gameState.gameTableMessagesDetails = {
              id: 299,
              message: 'You need to add more chips to the table in order to continue.',
              timestamp: null,
            }
            gameState.zoomBuyIn = zoomBuyIn
            // gameState.gameHandId = this.parseInt(this.gameHandId)

            // Show no balance message
            self.room.fireAnimationEvent('table-common-message-show', gameState)
          }
          self.room.fireAnimationEvent('table-rejoin-show', reJoin)

        } else if (currentUser.caption === "Active") {
          const playerStatus: any = {
            status: 'none',
            seatId,
            timestamp: null,
          }
          const gameState = { timestamp: null }
          const sitOutState = { isAutoSitout: false }
          const userBalanceDetails = { betChipsInfo: [], timestamp: null }

          userBalanceDetails.betChipsInfo = [{
            balance: currentUser.playerChips,
            seatId,
          }]
          self.room.fireAnimationEvent('table-player-status', playerStatus)
          self.room.fireAnimationEvent('table-player-balance', userBalanceDetails)
          self.room.gameState.updateGameState('table-update-auto-sitout-status', sitOutState)
          self.room.fireAnimationEvent('table-rejoin-hide', gameState)
          self.room.fireAnimationEvent('table-show-finding-opponents', gameState)

        }
      }
    }
  },

  handleZoomLobbyQuit: ({ reasonCode }) => {
    if (reasonCode === LOBBY_QUIT_REASON.SITOUT_TIME_EXPIRED) {
      self.setUserKickedOut(true)
      self.sitOutRefId = null
      const currentIndex = self.rootStore.PokerTables?.openTables?.findIndex(table => table.roomId === self.roomId)
      const roomId = `Zoom-buy-in-${currentIndex}`
      const playerHide = { timestamp: null, seatId: 0 }
      const seatId = self.room.userList.find(user => user.username === sfsLoginDetails.username)?.seatId
      if (seatId) {
        playerHide.seatId = seatId
      }
      self.room.fireAnimationEvent('table-player-tab-cards-hide', { timestamp: null })
      self.room.fireAnimationEvent('table-common-message-modal-hide', { timestamp: null })
      self.room.fireAnimationEvent('table-player-hide', playerHide)
      self.room.fireAnimationEvent('table-player-hand-strength-meter-hide', {})
      self.room.fireAnimationEvent('table-reset', { timestamp: null })
      self.room.fireAnimationEvent('table-rejoin-show', { isAutoSitout: true })
      self.room.fireAnimationEvent('table-hide-finding-opponents', { timestamp: null })
      self.room.fireAnimationEvent('table-zoom-buy-in-hide', { timestamp: null, handleModal: false })
      roomManager.replaceRoomId(self.uniquePlayerId, roomId)
      const tableGameState = self.room.gameState
      tableGameState.replaceZoomGameState()
      self.roomId = roomId
      tableGameState.setState({ userInGame: false, userSeated: false })
    } else if (reasonCode === LOBBY_QUIT_REASON.PLAYER_REQUEST) {
      self.room.fireAnimationEvent('table-zoom-exit', { timestamp: null })
      self.autoExitTable()
    } else if (reasonCode === LOBBY_QUIT_REASON.CONFIG_DISABLED) {
      const playerHide = { timestamp: null, seatId: 0 }
      const seatId = self.room.userList.find(user => user.username === sfsLoginDetails.username)?.seatId
      if (seatId) {
        playerHide.seatId = seatId
      }
      const tableGameState = self.room.gameState
      tableGameState.setState({ userInGame: false, userSeated: false })
      self.room.fireAnimationEvent('table-hide-finding-opponents', { timestamp: null })
      self.room.fireAnimationEvent('table-player-hide', playerHide)
      self.room.fireAnimationEvent('table-rejoin-hide', { isAutoSitout: false })
      self.room.fireAnimationEvent('table-closed', {})
    }

  },

  sitOutState: (data) => {
    Logger.log('Setting sit out state')
    const reJoin = { isAutoSitout: false }
    const seatId = self.room.userList.find(user => user.username === sfsLoginDetails.username)?.seatId ?? 0

    self.sitOutRefId = self.uniquePlayerId
    self.setConnected(CONNECT_STATUS.CONNECTED)
    self.setInitialized(true)
    const resetState = { timestamp: null }
    self.room.fireAnimationEvent('table-reset', resetState)
    self.room.fireAnimationEvent('table-player-tab-cards-hide', resetState)
    self.room.fireAnimationEvent('table-dealer-hide', resetState)
    self.room.fireAnimationEvent('table-player-extra-timer-hide', {})
    self.room.fireAnimationEvent('table-hide-finding-opponents', { timestamp: null })
    self.room.fireAnimationEvent('table-zoom-players-hide', {
      seatIds: self.room.userList
        .filter((users) => users.username !== sfsLoginDetails.username)
        .map((users) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now(),
    })
    self.room.setUserList(self.room.userList
      .filter((users) => users.username === sfsLoginDetails.username))
    self.room.fireAnimationEvent('table-player-action-hide', resetState)
    self.room.fireAnimationEvent('table-player-advance-action-hide', resetState)
    self.room.fireAnimationEvent('table-player-tab-timer-hide', resetState)
    self.room.fireAnimationEvent('table-rejoin-show', reJoin)
    const tableGameState = self.room.gameState
    tableGameState.replaceZoomGameState()
    self.roomId = String(self.uniquePlayerId)
    roomManager.replaceRoomId(self.uniquePlayerId, self.uniquePlayerId)
    const result: any = {
      status: 'sitOut',
      seatId,
      timestamp: null,
    }
    const userBalanceDetails = {
      betChipsInfo: [{
        balance: data.startingPlayerChips,
        seatId,
      }]
    }
    self.room.fireAnimationEvent('table-player-balance', userBalanceDetails)
    self.room.fireAnimationEvent('table-player-status', result)

  },

  replaceDummyBuyInTable: (data) => {
    // Resetting state
    const gameState = self.room.gameState
    const roomId = `${data.uniquePlayerId}`

    gameState.replaceZoomGameState()

    // Shifting RoomHandler instance to current room
    roomManager.replaceUniquePlayerId(self.uniquePlayerId, data.uniquePlayerId)
    self.uniquePlayerId = data.uniquePlayerId

    roomManager.replaceRoomId(self.uniquePlayerId, roomId)
    self.roomId = roomId

    self.startingPlayerChips = data.startingPlayerChips
    self.isSitOutDummyTable = false
    self.isDummy = false
    self.setUserKickedOut(false)
    self.room.fireAnimationEvent('table-rejoin-hide', { isAutoSitout: false })
    self.dummyTableInit()
  },

  changeToNewTable: flow(function* (data) {
    try {
      Logger.log('changeToNewTable', data, self.blocksReady)
      if (!self.blocksReady) {
        self.replacingTableData = data
        return
      }

      if (self.sitOutRefId) {
        self.sitOutRefId = null
      }

      if (self.isSitOutDummyTable) {
        self.isSitOutDummyTable = false
      }

      if (data.roomId !== self.roomId) {
        Logger.log(`changeToNewTable CHANGING_ROOM - ${self.roomId} -> ${data.roomId} `)
        // Cleaning the previous game state
        const gameState = self.room.gameState
        gameState.replaceZoomGameState()
        roomManager.replaceRoomId(self.uniquePlayerId, data.roomId)

        // Creating new game state
        self.roomId = data.roomId
      }

      const serverAddress = data.serverAddress.split(';')[0]

      if (serverAddress !== self.serverAddress) {
        Logger.log(`changeToNewTable CHANGING_SERVERS - ${self.serverAddress} -> ${data.serverAddress} `)
        const prevSeatId = self.room.previousUserSeatId ?? 0
        self.serverAddress && self.destroyConnector()

        // initializing new server and connecting
        self.serverAddress = data.serverAddress
        self.room.previousUserSeatId = prevSeatId

        self.initializeConnector()
        self.setConnectStatus(CONNECT_STATUS.NONE)

      }
      self.rootStore.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
      self.lobbyId === LOBBY_ID.ZOOM_GAME && self.setShiftingTable(true)
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.NONE)

      if (self.replacingTableData) {
        self.replacingTableData = null
      }

    } catch (e) {
      Logger.log(`Error in change to new table - ${e}`)
    }
  }),

  connect: flow(function* (joinRoom = false) {
    try {
      Logger.log('POKER_TABLE_VIEW_NEW - CONNECTED', { joinRoom })
      if (self.connector.connected && self.connector.sfs?.isConnected) {
        self.connectedListener()
      } else {
        self.connector.initSFS()
      }
    } catch (e) {
      Logger.error(e, 'connect')
    }
  }),

  initialize: flow(function* () {
    if (self.isDummy) {
      self.dummyTableInit()
    } else {
      if (!self.connector.isLoginInProgress) {
        // Checking table availability after reconnection
        Logger.log(`isReconnectedAfterJoiningTable - ${self.rootStore.ngeMainLobbyConnector?.isReconnectedAfterJoiningTable}`)
        // Case - Reconnection for Fast Tables
        // For fast tables reconnection we are relying on
        // main lobby connection(check `handleUserJoinedRooms` in connector.ts)
        // as user could have been moved to another room during disconnection.
        // Note - Reconnection of both fast lobby server and table is handled
        // on the basis of the information available in joined rooms(serverRoomSetMap) in main lobby
        if (!(self.rootStore.ngeMainLobbyConnector?.isReconnectedAfterJoiningTable && self.isZoom)) {
          if (self.connector.connected && self.connector.sfs.isConnected) {
            Logger.log(`Adding ${self.roomId} to queue`)
            yield joinRoomQueue.enqueue(self.connector.joinRoomRequest.bind(self.connector, self.roomId), self.roomId)
            Logger.log(`Room Joined - ${self.roomId}`)
          } else {
            self.connector.connected = false
            self.connect()
          }
        }

        if (self.initialized && !self.replacingTableInitialized) {
          Logger.log(`Setting replacing table flag true`)
          self.setReplacingTableInitialized(true)
        }
      }
    }

  }),

  getGamePlayerStats: flow(function* (userIds) {
    PokerModalUserInfoUtils.getGameStats(userIds, [self.room.roomProperties.miniGameTypeId], self.isTourney, self.isZoom, self.isTableAllInFold, self.rootStore.MyCareerStore)
    PokerModalUserInfoUtils.getCareerStats(userIds, self.isTourney, self.rootStore.WinnersStore)
    // PokerModalUserInfoUtils.getBadBeatSummary(userIds, self.rootStore.BadBeatCounterStore)
  }),

  getUserBalanceInfo: flow(function* () {
    return yield self.room.getUserBalanceInfo()
  }),

  replaceTable: flow(function* (roomId: number) {
    // Not applicable for zoom
  }),

  autoExitTable: flow(function* () {
    yield self.rootStore.PokerTables.exitTable(self, false)
  }),

  reconnectTable: flow(function* () {
    // Not applicable for zoom
  }),

  exit: flow(function*() {
    try {
      if (self.isZoom) {
        self.leaveLobby()
      }
      else {
        self.c.quit()
      }
    } catch (err) {}
  }),

  leaveLobby: () => {
    const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
    self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].leaveLobby(self.uniquePlayerId, zoomLobbyProperties.lobbyName)
  },

  quitLobby: () => {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].quitLobby(self.uniquePlayerId, zoomLobbyProperties.lobbyName)
    } else {
      self.c.leaveSeat()
    }
  },

  destroy: () => {
    destroy(self)
  },

  destroyConnector: () => {
    if (!self.isDummy) {
      // self.connector.removeListener('connected', self.connectedListener)
      self.connector.removeListener('disconnected', self.disconnectedListener)
      self.connector.removeListener('connection_failed', self.disconnectedListener)
      self.connector.removeListener('login_success', self.connectedListener)
      self.connector.removeListener('room_join_error', self.roomJoinFailureListener)
      self.room.removeListener('auto_quit_table', self.quitTableListener)
      self.room.removeListener('zoom-lobby-player-status', self.sitOutListener)
    }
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

  setReplacingTableInitialized: (value:boolean) => {
    if (self.replacingTableInitialized !== value) self.replacingTableInitialized = value
  },

  setPointsReady: (value: boolean) => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setBlocksReady: (value: boolean) => {
    Logger.log(`${self.roomId} - setBlocksReady`)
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

  setUserKickedOut(kickedOut:boolean) {
    if (kickedOut !== self.userKickedOut) self.userKickedOut = kickedOut
  },

  setShiftingTable(isShiftingTable:boolean) {
    if (isShiftingTable !== self.isShiftingTable) self.isShiftingTable = isShiftingTable
  },

  setTableClosed(value:boolean) {
    if (value !== self.isTableClosed) self.isTableClosed = value
  },

  setTableExiting(value:boolean) {
    if (value !== self.isTableExiting) self.isTableExiting = value
  },

  setPingDisconnect(value:boolean) {
    if (value !== self.pingDisconnect) self.pingDisconnect = value
  }

})

const pokerTableEventActions = (self) => ({
  setShiftSeats: (value: number) => {
    self.shiftSeatsProgress = value
  },

  closeTableBuyIn() {
    const timestamp = null
    self.eventQueueManager.emit('model', 'table-buy-in-hide', { timestamp })
  },

  unReserveSeat(seatId: number) {
    const unReserveSeatState = {
      seatId: Number(seatId),
      status: 'none',
      timestamp: Date.now(),
    }
    self.eventQueueManager.emit('model', 'table-player-status', unReserveSeatState)
  },

  async reJoinTable() {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)

      if (self.sitOutAmount === 0 || self.userKickedOut) {
        const zoomBuyIn = {
          smallBlind: zoomLobbyProperties.smallBlind,
          bigBlind: zoomLobbyProperties.bigBlind,
          tableId: self.id,
          maxBuyIn: zoomLobbyProperties.maxBuyIn,
          minBuyIn: zoomLobbyProperties.minBuyIn,
          roomName: zoomLobbyProperties.lobbyName,
          serverAddress: zoomLobbyProperties.lobbyAddress,
          sitOutRefId: self.userKickedOut ? null : self.sitOutRefId,
          prevUniquePlayerId: self.uniquePlayerId,
          lobbyId: self.lobbyId
        }
        self.room.fireAnimationEvent('table-zoom-buy-in-open', zoomBuyIn)
      } else {
        self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].joinZoomGameRequest({
          buyInAmount: self.sitOutAmount,
          roomName: zoomLobbyProperties.lobbyName,
          reJoin: true,
          uniquePlayerId: self.sitOutRefId,
        })
      }
    } else {
      const currentUser = self.room.userList.find(user => user.username === sfsLoginDetails.username)
      if (currentUser?.stake === 0 || (self.isTableAllInFold && currentUser?.stake < self.room?.roomProperties?.minbuyin)) {
        const gameState: any = { }
        gameState.gameTableMessagesDetails = {
          id: 299,
          message: 'You need to add more chips to the table in order to continue.',
          timestamp: null,
          isAllInFold: self.isTableAllInFold
        }
        gameState.gameHandId = self.room.gameState.gameHandId

        self.room.fireAnimationEvent('table-common-message-show', gameState)
      } else {
        return await self.c.userSitOut(false, 2, null, self.roomId)
      }
    }
  },

  async joinSimilarTable () {
    if (self.isZoom) {
      if (self.userKickedOut) {
        return { navigateToLobby: true }
      } else {
        const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
        const defaultBuyInPreference = self.rootStore.PokerTables.pokerTableSettings.currentSettings.buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]
        const isDefaultBuyInEnabled = self.rootStore.AppStaticConfigStore.gameSettingsConfig.defaultBuyinEnabled

        let buyInAmount = zoomLobbyProperties.minBuyIn
        if (defaultBuyInPreference?.isSelected && isDefaultBuyInEnabled) buyInAmount = zoomLobbyProperties.maxBuyIn * (defaultBuyInPreference?.defaultBuyInPct / 100)
        if (buyInAmount < zoomLobbyProperties.minBuyIn) buyInAmount = zoomLobbyProperties.minBuyIn
        if (buyInAmount > zoomLobbyProperties.maxBuyIn) buyInAmount = zoomLobbyProperties.maxBuyIn

        return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].joinZoomGameRequest({
          buyInAmount,
          roomName: zoomLobbyProperties.lobbyName,
          reJoin: false,
          uniquePlayerId: null,
          isJoinSimilar: true,
          bigBlind: zoomLobbyProperties.bigBlind
        })
      }
    } else {
      self.c.joinSimilar()
      const result = await self.rootStore.ngeMainLobbyConnector.joinGameRequest({ sendRequest: false, isJoinSimilar: true })
      if (result.roomId === self.roomId) {
        // If user gets a seat on same table on which user was spectator
        // then not showing join similar blocker
        result.isSuccess = false
      }
      return result
    }
  },

  async getProfitLossDetails() {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getProfitLossDetails(self.uniquePlayerId, self.lobbyRoomName)
    } else {
      return await self.c.getProfitLossDetails()
    }
  },

  async getUserStatistics() {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getUserStatistics(self.uniquePlayerId, self.lobbyRoomName)
    } else {
      return await self.c.getUserStatistics()
    }
  },

  async getGameHandHistory() {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getGameHandHistory(self.uniquePlayerId, self.lobbyRoomName)
    } else {
      return await self.c.getGameHandHistory()
    }
  },

  async userSitOut(doSitOut, sitOutType) {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].userSitOut(doSitOut, sitOutType, self.uniquePlayerId, self.lobbyRoomName)
    } else {
      return await self.c.userSitOut(doSitOut, sitOutType, null, self.roomId)
    }
  },

  async getUserTopUpAvailability(seatId, isOverride) {
    Logger.log('getUserTopUpAvailability', seatId, isOverride)
    Logger.log('zoomConfigId', self.zoomConfigId)
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      Logger.log('zoomLobbyProperties', zoomLobbyProperties)
      Logger.log('lobbyName', self.lobbyRoomName)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getUserTopUpAvailability(seatId, isOverride, self.uniquePlayerId, self.lobbyRoomName)

    } else {
      return await self.c.getUserTopUpAvailability(seatId, isOverride, null, self.roomId)
    }
  },

  async topUpUserChips(topupAmount) {
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].topUpUserChips(topupAmount, self.uniquePlayerId, self.lobbyRoomName)
    } else {
      return await self.c.topUpUserChips(topupAmount, null, self.roomId)
    }
  },

})

const pokerTableViews = (self) => ({

  get tableIndex () {
    return self.rootStore.PokerTables?.openTables?.findIndex((table) => table.roomId === self.roomId)
  },

  get isAnimationShiftSeats() {
    return self.shiftSeatsProgress === 1
  },

  get isAnimationShiftSeatsFinished() {
    return self.shiftSeatsProgress === 2
  },

  get c(): RoomHandler {
    return self.room
  },

  get isReconnecting() {
    return self.connectStatus === CONNECT_STATUS.RECONNECTING || self.connectStatus === CONNECT_STATUS.DISCONNECT
  },

  get isCannotConnect() {
    return self.connectStatus === CONNECT_STATUS.CANNOT_CONNECT
  },

  get isAlive() {
    return isAlive(self) && !self.isDetached
  },

  get isReady() {
    return self.isTableClosed || (isAlive(self) && ((self.connected && self.initialized) || self.isShiftingTable) && self.pointsReady && self.hideBlocker)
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

  get isAudible() {
    return isAlive(self) &&
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isSoundSelected // Should ONLY play sounds if sound is selected in settings modal
  },

  get canVibrate() {
    return isAlive(self) &&
      self.rootStore.PokerTables.isReady && // Sound not vibrate if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not vibrate if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY vibrate for an active table
      self.rootStore.PokerTables.isVibrationSelected // Should ONLY vibrate if vibration is selected in settings modal
  },

  get lobbyRoomName() {
    return joinedZoomLobby.get(self.zoomConfigId)?.lobbyName
  },

  get numberOfCards() {
    return GameVariantsCards[self.gameId]
  },

  get isPracticeTable() {
    return self.coinTypeId === COIN_TYPE.PRACTICE
  },

  get isTableAllInFold() {
    return self.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
  },

  get isTourney() {
    return ![LOBBY_ID.RING_GAME, LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD].includes(self.lobbyId)
  },

  get isZoom() {
    return LOBBY_ID.ZOOM_GAME === self.lobbyId
  },

  get configId() {
    return self.room?.roomProperties?.configId
  },

  get isTutorial() {
    return LOBBY_ID.TUTORIAL === self.lobbyId
  },

  get isSuperHoldem() {
    return self.gameId === GAME_ID.SUPER_HOLD_EM
  },

  get isPLO() {
    return [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(self.gameId)
  },

  get isStackBB() {
    return (self.rootStore.PokerTables.isBBTourneySelected && self.isTourney) || (self.rootStore.PokerTables.isBBCashGameSelected && !self.isTourney)
  }
})

export const PokerTableViewNewModel = types
  .model('PokerTableViewNew')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInstances)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .actions(pokerTableModelHooks)
  .actions(pokerTableSetActions)
  .actions(pokerTableEventActions)
  .views(pokerTableViews)

export interface PokerTableViewNew extends Instance<typeof PokerTableViewNewModel> {}

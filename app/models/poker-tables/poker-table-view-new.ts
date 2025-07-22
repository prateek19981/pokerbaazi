import { DeckType } from '@assets'
import { DefaultMultiDayType, IDynamicLobbyData, IMultiDayType, IUserDynamicLobbyData } from '@baazi-games/connector-services'
import { SHOTS_GAME_STATS_GAME_TYPE, ShotsGameStatsInterface, ShotsGameStatsUserData } from '@baazi-games/js-api-services/src/types'
import { config } from '@config'
import {
  ACTIVE_AVATAR,
  COIN_TYPE,
  CONNECT_STATUS,
  GAME_ID,
  GameVariantsCards,
  LOBBY_ID,
  LOBBY_QUIT_REASON,
  NUMBER_OF_CARDS,
  ROOM_JOIN_ERROR,
  SEAT_SHIFT_PROGRESS,
  SNACKBAR_STATUS,
  SnackbarDuration,
  TABLE_QUIT_REASON,
  ToasterPriority
} from '@constants'
import { IAICMemberData, IAICMultipleMemberData } from '@models'
import {
  Api,
  ApiService,
  ErrorHandler,
  getPokerStatsKey,
  joinedZoomLobby,
  joinRoomQueue,
  Logger,
  RoomHandler,
  roomManager,
  SfsConnector,
  sfsLoginDetails,
  shouldRefreshToken,
  TOURNAMENT_STAGE
} from '@services'
import { delay, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { destroy, flow, Instance, isAlive, ModelActions, types } from 'mobx-state-tree'
import { PokerModalUserInfoUtils } from '../../screens/poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
import { getFirebaseInstance } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { Environment } from '../environment'
import { withRootStore } from '../extensions/with-root-store'
import { ICreateTourneyNGE } from '../home-tourney-v2'
import { EventQueueManager } from './event-queue-manager'
import { BUY_IN_SETTINGS_OPTIONS, StatsUsersInterface } from './index'

const STATE_RESTRICTION_TOASTER_OPTIONS: SnackbarOptions = {
  priority: ToasterPriority.HIGH,
  duration: SnackbarDuration.MEDIUM,
  translate: false,
  autoHide: true
}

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
  room: RoomHandler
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
  shiftSeatsProgress: SEAT_SHIFT_PROGRESS.DEFAULT,

  isTableExiting: false,
  isDetached: false,
  pingDisconnect: false,
  tourneyInfo: {},
  tourneyLobby: null,
  lastTourneyMicroNotificationShownTime: 0,
  lastShownITMAwayPlace: -1,
  nextStateRestrictionShowTime: 0
})

const pokerTableGameState = (self: any) => ({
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
  lbWinnerData: null as LeaderboardEventDataType,
  leaderboardData: null as LeaderboardDataType
})

const pokerTableModelHooks = (self): ModelActions => ({
  afterAttach: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::afterAttach - roomId: ${self.serverAddress}|${self.roomId}, isDummy: ${self.isDummy}`)
    if (self.isDummy) {
      self.initializeDummyConnector()
    } else {
      self.initializeConnector()
    }
  },

  beforeDetach: (): void => {
    try {
      ErrorHandler.addBreadcrumb(`TableStore::beforeDetach - roomId: ${self.serverAddress}|${self.roomId}}`)
      roomManager.deleteRoom(self.uniquePlayerId)
      self.connector?.removeListener('disconnected', self.disconnectedListener)
      self.connector?.removeListener('connection_failed', self.disconnectedListener)
      self.connector?.removeListener('login_success', self.connectedListener)
      self.connector?.removeListener('room_join_error', self.roomJoinFailureListener)
      self.connector?.removeListener('server-ping', self.serverPingListener)
      self.room?.removeListener('auto_quit_table', self.quitTableListener)
      self.room?.removeListener('zoom-lobby-player-status', self.sitOutListener)
      self.rootStore.HomeTourneyDetailsV2.removeTourney(self.tourneyInfo, `poker-table-${self.id}`)
      self.isDetached = true
    } catch (e) {
      Logger.error(`TableStore::beforeDetach - roomId: ${self.serverAddress}|${self.roomId}, error:${e}`, e)
    }
  },

  initializeConnector: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::initializeConnector - roomId: ${self.serverAddress}|${self.roomId}`)
    const { serverAddress, initializeRoom } = self
    self.isDummy = false
    self.serverAddress = serverAddress.split(';')[0]
    self.connector = Environment.getSfsConnector(self.serverAddress)
    initializeRoom()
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

  initializeDummyConnector: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::initializeDummyConnector - roomId: ${self.serverAddress}|${self.roomId}`)
    self.initializeRoom()
    self.room.on('zoom-lobby-player-status', self.sitOutListener)
    self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    self.dummyTableInit()
  },

  initializeRoom: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::initializeRoom - roomId: ${self.serverAddress}|${self.roomId}`)
    self.room = roomManager.createRoom(self.uniquePlayerId, self.roomId, new RoomHandler()).roomHandler
  },

  getTourneyLobby: (): void => {
    Logger.info(`TableStore::getTourneyLobby - roomId: ${self.serverAddress}|${self.roomId}`)
    if (!self.tourneyLobby) {
      const tournamentLobbyDetails = self.room?.tournamentLobbyDetails
      Logger.log(`TableStore::getTourneyLobby - tournamentLobbyDetails: ${tournamentLobbyDetails}`)
      if (tournamentLobbyDetails?.tourLobbyAddress && tournamentLobbyDetails?.tourLobbyName) {
        const createTourneyNGE: ICreateTourneyNGE = {
          serverUrl: tournamentLobbyDetails.tourLobbyAddress,
          lobbyName: tournamentLobbyDetails.tourLobbyName
        }
        self.tourneyInfo = createTourneyNGE
        self.tourneyLobby = self.rootStore.HomeTourneyDetailsV2.createTourney(`poker-table-${self.id}`, createTourneyNGE)
      }
    }
    return self.tourneyLobby
  },

  getDynamicLobbyData: flow(function *() {
    Logger.info(`TableStore::getDynamicLobbyData - roomId: ${self.serverAddress}|${self.roomId}`)
    const tourneyLobby = self.getTourneyLobby()
    Logger.info(`TableStore::getDynamicLobbyData - tourneyLobby - ${tourneyLobby}`)
    if (tourneyLobby) {
      return (yield tourneyLobby.getDynamicLobbyData()) as IDynamicLobbyData
    }
    return undefined
  }),

  getUserDynamicLobbyData: flow(function *() {
    Logger.info(`TableStore::getUserDynamicLobbyData - roomId: ${self.serverAddress}|${self.roomId}`)
    const tourneyLobby = self.getTourneyLobby()
    Logger.info(`TableStore::getUserDynamicLobbyData - tourneyLobby - ${tourneyLobby}`)
    if (tourneyLobby) {
      return (yield tourneyLobby.getUserDynamicLobbyData()) as IUserDynamicLobbyData
    }
    return undefined
  }),

  dummyTableInit: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::dummyTableInit - roomId: ${self.serverAddress}|${self.roomId}`)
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
        activeAvatar: self.rootStore.AuthStore.activeAvatar,
        avatarExternalImage: self.rootStore.AuthStore.avatarExternalImage,
        username: sfsLoginDetails.username,
        stake: self.startingPlayerChips,
        level: '',
        device: '',
        location: '',
        state: self.isSitOutDummyTable ? 'sitOut' : 'none',
        cards: []
      }
    ]

    let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
    if (self.gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
    if (self.gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
    if (self.gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6
    if (self.gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM

    const gameState = {
      gameNumberOfSeats: zoomLobbyProperties.gameNumberOfSeats,
      gameNumberOfCards: gameNumberOfCards,
      userSeated: true,
      userInGame: false,
      userSeatId: seatId,
      userSeats: userSeats,
      gameBigBlind: zoomLobbyProperties.bigBlind,
      gameSmallBlind: zoomLobbyProperties.smallBlind,
      isZoomGame: true,
      isDummyTable: true,
      isTutorial: false
    }

    self.room.gameState.setState(gameState)
    self.room.fireAnimationEvent('table-init', gameState)
    if (self.isSitOutDummyTable) {
      const reJoin = { isAutoSitout: false }
      self.sitOutAmount = self.startingPlayerChips
      self.sitOutRefId = self.uniquePlayerId
      if (self.startingPlayerChips === 0) {
        reJoin.isAutoSitout = true
        self.room.gameState.updateGameState('table-update-auto-sitout-status', reJoin)
        const newLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
        const zoomBuyIn = {
          smallBlind: newLobbyProperties.smallBlind,
          bigBlind: newLobbyProperties.bigBlind,
          tableId: self.id,
          maxBuyIn: newLobbyProperties.maxBuyIn,
          minBuyIn: newLobbyProperties.minBuyIn,
          roomName: newLobbyProperties.lobbyName,
          serverAddress: newLobbyProperties.lobbyAddress,
          sitOutRefId: self.sitOutRefId
        }

        const commonMessageParams = {
          gameTableMessagesDetails: {
            id: 299,
            message: 'You need to add more chips to the table in order to continue.',
            timestamp: null
          },
          zoomBuyIn: zoomBuyIn
        }

        // Show no balance message
        self.room.fireAnimationEvent('table-common-message-show', commonMessageParams)
      }
      self.room.fireAnimationEvent('table-rejoin-show', reJoin)
    } else {
      self.room.fireAnimationEvent('table-show-finding-opponents', { timestamp: null })
    }
  },

  connectedListener: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::connectedListener - roomId: ${self.serverAddress}|${self.roomId}`)
    if (isAlive(self)) {
      self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      self.setPingDisconnect(false)
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    }
  },

  disconnectedListener: flow(function *(reason: string) {
    Logger.log(`TableStore::disconnectedListener - roomId: ${self.serverAddress}|${self.roomId}, reason:${reason}`)
    if (isAlive(self)) {
      try {
        if (self.roomId.includes('Zoom-buy-in-')) {
          self.closeTable()
        } else {
          self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
          if (reason !== 'reconnect') {
            Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(true)
            self.connector.connected = false
            !self.isZoom && self.connector.onReconnect()
          } else {
            const refreshToken: boolean = yield shouldRefreshToken()
            ErrorHandler.addBreadcrumb(
              `TableStore::disconnectedListener - Going to refresh token, roomId: ${self.serverAddress}|${self.roomId}, refreshToken: ${refreshToken}`
            )
            const firebaseIdToken: string = yield getFirebaseInstance().auth().currentUser?.getIdToken(refreshToken)
            if (refreshToken) {
              ApiService.getInstance().setAuthToken(firebaseIdToken, 'PokerTableViewNew_disconnectedListener')
            }
            if (firebaseIdToken) {
              ErrorHandler.addBreadcrumb(
                `TableStore::disconnectedListener - Connecting with new firebaseIdToken, roomId: ${self.serverAddress}|${self.roomId}, connector: ${!!self.connector}`
              )
              self.connector.initSFS(self.rootStore.AuthStore.userNickname, firebaseIdToken, true)
            }
          }
        }
      } catch (e) {
        ErrorHandler.addBreadcrumb(`TableStore::disconnectedListener - roomId: ${self.serverAddress}|${self.roomId}, error: ${e}`)
      }
    }
  }),

  roomJoinFailureListener: (data: { errorCode: ROOM_JOIN_ERROR; roomName: string }): void => {
    Logger.log(
      `TableStore::roomJoinFailureListener - roomId: ${self.serverAddress}|${self.roomId}, initialized: ${self.initialized}, errorCode: ${data.errorCode}, roomName: ${data.roomName}`
    )
    if (isAlive(self) && data.roomName === self.roomId) {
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
        self.closeTable()
      }
    }
  },

  closeTable: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::closeTable - roomId: ${self.serverAddress}|${self.roomId}`)
    const playerHide = { timestamp: null, seatId: 0 }
    const hideState = { timestamp: null }
    const seatId = self.room.userList.find((user: { username: string }) => user.username === sfsLoginDetails.username)?.seatId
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
    self.room.setUserList([])
  },

  serverPingListener: ({ pingDropped }: { pingDropped: boolean }): void => {
    Logger.log(`TableStore::serverPingListener - roomId: ${self.serverAddress}|${self.roomId}, pingDropped: ${pingDropped}`)
    self.setPingDisconnect(pingDropped)
  },

  quitTableListener: (data: { isSuccess: boolean; code: TABLE_QUIT_REASON }): void => {
    ErrorHandler.addBreadcrumb(`TableStore::quitTableListener - roomId: ${self.serverAddress}|${self.roomId}, data: ${data}`)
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
                .filter((users: { username: string }) => users.username !== currentUserName)
                .map((users: { seatId: number }) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now()
            })
            self.room.setUserList(self.room.userList.filter((users: { username: string }) => users.username === currentUserName))
            self.room.fireAnimationEvent('table-reset', {
              timestamp: null
            })
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_SHUFFLING) {
            const currentUserName = sfsLoginDetails.username
            self.room.fireAnimationEvent('table-zoom-players-hide', {
              seatIds: self.room.userList
                .filter((users: { username: string }) => users.username !== currentUserName)
                .map((users: { seatId: number }) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now()
            })
            self.room.setUserList(self.room.userList.filter((users: { username: string }) => users.username === currentUserName))
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_PLAYER_REQUEST) {
            self.room.setUserList([])
          } else if ([TABLE_QUIT_REASON.DUE_TO_TABLE_EXPIRATION, TABLE_QUIT_REASON.DUE_TO_DISABLED_CONFIG_ID].includes(data.code)) {
            self.closeTable()
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_TABLE_SHIFT) {
            self.room.setUserList([])
            self.setReplacingTable(true)
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_TOURNEY_CANCELLATION) {
            self.room.setUserList([])
            self.room.fireAnimationEvent('table-reset', {
              timestamp: null
            })
            self.room.fireAnimationEvent('table-stopped', {
              timestamp: null
            })
          } else if (data.code === TABLE_QUIT_REASON.DUE_TO_TOURNEY_FINISHED) {
            self.room.setUserList([])
            self.room.fireAnimationEvent('table-reset', {
              timestamp: null
            })
          }

          Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
          self.room.setSeatAnimShown(false)
          if (self.rootStore.PokerTables?.openTables?.length === 0) {
            self.rootStore.PokerTables.setJoinSimilarInProgress(false)
          }
          if (
            ![
              TABLE_QUIT_REASON.DUE_TO_TABLE_EXPIRATION,
              TABLE_QUIT_REASON.DUE_TO_PLAYER_REQUEST,
              TABLE_QUIT_REASON.DUE_TO_DISABLED_CONFIG_ID,
              TABLE_QUIT_REASON.DUE_TO_SITOUT
            ].includes(data.code)
          ) {
            self.room.fireAnimationEvent('table-show-finding-opponents', { timestamp: null })
          }
        }
      } catch (e) {
        Logger.error(`TableStore::quitTableListener - roomId: ${self.serverAddress}|${self.roomId}, error: ${e}`, e)
      }
    }
  },

  sitOutListener: (data: { respList: Array<ObjectType> }): void => {
    ErrorHandler.addBreadcrumb(`TableStore::sitOutListener - roomId: ${self.serverAddress}|${self.roomId}, data: ${data}`)
    if (isAlive(self)) {
      const currentUserName: string = sfsLoginDetails.username
      const currentUser = data.respList.find((user) => user.playerName === currentUserName)
      if (currentUser) {
        self.sitOutRefId = currentUser.id
        const currentUserFromList = self.room.userList.find((user: { username: string }) => user.username === currentUserName)
        const seatId = currentUserFromList?.seatId ?? 0
        if (currentUser.caption === 'Sitout') {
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
              .filter((users: { username: string }) => users.username !== currentUserName)
              .map((users: { seatId: number }) => users.seatId),
            userWasSeated: false,
            timestamp: Date.now()
          })
          self.room.setUserList(self.room.userList.filter((users: { username: string }) => users.username === currentUserName))
          const tableGameState = self.room.gameState
          tableGameState.replaceZoomGameState()
          self.roomId = String(self.uniquePlayerId)
          roomManager.replaceRoomId(self.uniquePlayerId, self.uniquePlayerId)
          const reJoin = { isAutoSitout: false }

          self.room.fireAnimationEvent('table-player-status', {
            status: 'sitOut',
            seatId,
            timestamp: null
          })

          // In Case of topUp
          if (currentUserFromList && currentUser.playerChips > currentUserFromList.stake) {
            const userBalanceDetails = {
              betChipsInfo: [
                {
                  balance: currentUser.playerChips,
                  seatId
                }
              ],
              timestamp: null
            }
            self.room.fireAnimationEvent('table-player-balance', userBalanceDetails)
            // self.room.fireAnimationEvent('table-top-up-show-status', { topUpMessage: 'Topup Successful' })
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
            const commonMessageParams = {
              gameTableMessagesDetails: {
                id: 299,
                message: 'You need to add more chips to the table in order to continue.',
                timestamp: null
              },
              zoomBuyIn
            }
            // gameState.gameHandId = this.parseInt(this.gameHandId)

            // Show no balance message
            self.room.fireAnimationEvent('table-common-message-show', commonMessageParams)
          }
          self.room.fireAnimationEvent('table-rejoin-show', reJoin)
        } else if (currentUser.caption === 'Active') {
          const playerStatus = {
            status: 'none',
            seatId,
            timestamp: null
          }
          const gameState = { timestamp: null }
          const sitOutState = { isAutoSitout: false }
          const userBalanceDetails = {
            betChipsInfo: [
              {
                balance: currentUser.playerChips,
                seatId
              }
            ],
            timestamp: null
          }

          self.room.fireAnimationEvent('table-player-status', playerStatus)
          self.room.fireAnimationEvent('table-player-balance', userBalanceDetails)
          self.room.gameState.updateGameState('table-update-auto-sitout-status', sitOutState)
          self.room.fireAnimationEvent('table-rejoin-hide', gameState)
          self.room.fireAnimationEvent('table-show-finding-opponents', gameState)
        }
      }
    }
  },

  handleZoomLobbyQuit: ({ reasonCode }): void => {
    ErrorHandler.addBreadcrumb(
      `TableStore::handleZoomLobbyQuit - roomId: ${self.serverAddress}|${self.roomId}, reasonCode: ${self.reasonCode}`
    )
    if (reasonCode === LOBBY_QUIT_REASON.SITOUT_TIME_EXPIRED) {
      self.setUserKickedOut(true)
      self.sitOutRefId = null
      const currentIndex = self.rootStore.PokerTables?.openTables?.findIndex((table: { roomId: string }) => table.roomId === self.roomId)
      const roomId = `Zoom-buy-in-${currentIndex}`
      const playerHide = { timestamp: null, seatId: 0 }
      const seatId = self.room.userList.find((user: { username: string }) => user.username === sfsLoginDetails.username)?.seatId
      if (seatId) {
        playerHide.seatId = seatId
      }
      self.room.fireAnimationEvent('table-player-tab-cards-hide', { timestamp: null })
      self.room.fireAnimationEvent('table-common-message-modal-hide', { timestamp: null })
      self.room.fireAnimationEvent('table-player-hide', playerHide)
      self.room.fireAnimationEvent('table-player-hand-strength-meter-hide', {})
      self.room.fireAnimationEvent('table-reset', { timestamp: null })
      !self.isTableClosed && self.room.fireAnimationEvent('table-rejoin-show', { isAutoSitout: true })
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
      self.closeTable()
    }
  },

  sitOutState: (data: { startingPlayerChips: number }): void => {
    ErrorHandler.addBreadcrumb(
      `TableStore::afterAttach - roomId: ${self.serverAddress}|${self.roomId}, data: ${data && JSON.stringify(data)}`
    )
    const reJoin = { isAutoSitout: false }
    const seatId = self.room.userList.find((user: { username: string }) => user.username === sfsLoginDetails.username)?.seatId ?? 0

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
        .filter((users: { username: string }) => users.username !== sfsLoginDetails.username)
        .map((users: { seatId: number }) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now()
    })
    self.room.setUserList(self.room.userList.filter((users: { username: string }) => users.username === sfsLoginDetails.username))
    self.room.fireAnimationEvent('table-player-action-hide', resetState)
    self.room.fireAnimationEvent('table-player-advance-action-hide', resetState)
    self.room.fireAnimationEvent('table-player-tab-timer-hide', resetState)
    self.room.fireAnimationEvent('table-rejoin-show', reJoin)
    const tableGameState = self.room.gameState
    tableGameState.replaceZoomGameState()
    self.roomId = String(self.uniquePlayerId)
    roomManager.replaceRoomId(self.uniquePlayerId, self.uniquePlayerId)
    const result = {
      status: 'sitOut',
      seatId,
      timestamp: null
    }
    const userBalanceDetails = {
      betChipsInfo: [
        {
          balance: data.startingPlayerChips,
          seatId
        }
      ]
    }
    self.room.fireAnimationEvent('table-player-balance', userBalanceDetails)
    self.room.fireAnimationEvent('table-player-status', result)
  },

  replaceDummyBuyInTable: (data: { uniquePlayerId: string; startingPlayerChips: number }): void => {
    ErrorHandler.addBreadcrumb(
      `TableStore::replaceDummyBuyInTable - roomId: ${self.serverAddress}|${self.roomId}, data: ${data && JSON.stringify(data)}`
    )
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

  changeToNewTable: (data: { roomId: string; serverAddress: string }): void => {
    try {
      ErrorHandler.addBreadcrumb(
        `TableStore::changeToNewTable - roomId: ${self.serverAddress}|${self.roomId}, blocksReady: ${self.blocksReady}, data:${data && JSON.stringify(data)}`
      )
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
        ErrorHandler.addBreadcrumb(`TableStore::changeToNewTable - Changing room from ${self.roomId} to ${data.roomId}`)
        // Cleaning the previous game state
        const gameState = self.room.gameState
        gameState.replaceZoomGameState()
        roomManager.replaceRoomId(self.uniquePlayerId, data.roomId)

        // Creating new game state
        self.roomId = data.roomId
      }

      const serverAddress = data.serverAddress.split(';')[0]

      if (serverAddress !== self.serverAddress) {
        ErrorHandler.addBreadcrumb(
          `TableStore::changeToNewTable - roomId: ${self.serverAddress}|${self.roomId}, Changing server from ${self.serverAddress} to ${data.serverAddress}`
        )
        const prevSeatId = self.room.previousUserSeatId ?? 0
        self.serverAddress && self.destroyConnector()

        // initializing new server and connecting
        self.serverAddress = data.serverAddress
        self.room.previousUserSeatId = prevSeatId

        self.initializeConnector()
        self.setConnectStatus(CONNECT_STATUS.NONE)
      }
      Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
      self.lobbyId === LOBBY_ID.ZOOM_GAME && self.setShiftingTable(true)
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.NONE)

      if (self.replacingTableData) {
        self.replacingTableData = null
      }
    } catch (e) {
      Logger.error(`TableStore::changeToNewTable - roomId: ${self.serverAddress}|${self.roomId}, error: ${e}`, e)
    }
  },

  tableShift: function (data) {
    try {
      self.setReplacingTable(true)
      ErrorHandler.addBreadcrumb(
        `TableStore::tableShift - roomId: ${self.serverAddress}|${self.roomId}, blocksReady: ${self.blocksReady}, data:${data && JSON.stringify(data)}`
      )

      if (data.roomId !== self.roomId) {
        ErrorHandler.addBreadcrumb(`TableStore::tableShift - Changing room from ${self.roomId} to ${data.roomId}`)
        // Cleaning the previous game state
        const gameState = self.room.gameState
        self.isZoom ? gameState.replaceZoomGameState() : gameState.resetGameState(true)

        roomManager.replaceRoomUsingId(data.previousTableName, data.roomId)

        // Creating new game state
        self.roomId = data.roomId
      }

      const serverAddress = data.serverAddress.split(';')[0]

      if (serverAddress !== self.serverAddress) {
        ErrorHandler.addBreadcrumb(
          `TableStore::tableShift - roomId: ${self.serverAddress}|${self.roomId}, Changing server from ${self.serverAddress} to ${data.serverAddress}`
        )
        const prevSeatId = self.room.previousUserSeatId ?? 0
        self.serverAddress && self.destroyConnector()

        // initializing new server and connecting
        self.serverAddress = data.serverAddress
        self.room.previousUserSeatId = prevSeatId

        self.initializeConnector()
        self.setConnectStatus(CONNECT_STATUS.NONE)
      }

      Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.NONE)

      if (self.replacingTableData) {
        self.replacingTableData = null
      }
    } catch (e) {
      Logger.error(`TableStore::tableShift - roomId: ${self.serverAddress}|${self.roomId}, error: ${e}`, e)
    }
  },

  connect: flow(function *(joinRoom = false) {
    try {
      ErrorHandler.addBreadcrumb(`TableStore::connect - roomId: ${self.serverAddress}|${self.roomId}, joinRoom: ${joinRoom}`)
      if (self.connector.connected && self.connector.sfs?.isConnected) {
        self.connectedListener()
      } else {
        self.connector.initSFS(self.rootStore.AuthStore.userNickname, yield self.rootStore.AuthStore.getFirebaseIdToken())
      }
    } catch (e) {
      ErrorHandler.addBreadcrumb(`TableStore::connect - roomId: ${self.serverAddress}|${self.roomId}, error: ${e}`)
    }
  }),

  initialize: flow(function *() {
    ErrorHandler.addBreadcrumb(
      `TableStore::initialize - roomId: ${self.serverAddress}|${self.roomId}, isDummy: ${self.isDummy}, isLoginInProgress: ${self.connector.isLoginInProgress}`
    )
    if (self.isDummy) {
      self.dummyTableInit()
    } else {
      if (!self.connector.isLoginInProgress) {
        // Checking table availability after reconnection
        ErrorHandler.addBreadcrumb(
          `TableStore::initialize - roomId: ${self.serverAddress}|${self.roomId}, isReconnectedAfterJoiningTable: ${Environment.ngeMainLobbyConnector?.isReconnectedAfterJoiningTable}`
        )
        // Case - Reconnection for Fast Tables
        // For fast tables reconnection we are relying on
        // main lobby connection(check `handleUserJoinedRooms` in connector.ts)
        // as user could have been moved to another room during disconnection.
        // Note - Reconnection of both fast lobby server and table is handled
        // on the basis of the information available in joined rooms(serverRoomSetMap) in main lobby
        if (!(Environment.ngeMainLobbyConnector?.isReconnectedAfterJoiningTable && self.isZoom)) {
          if (self.connector.connected && self.connector.sfs.isConnected) {
            ErrorHandler.addBreadcrumb(`TableStore::initialize - Adding roomId: ${self.serverAddress}|${self.roomId} to queue`)
            // TODO: Check if queue required or not
            yield joinRoomQueue.enqueue(self.connector.joinRoomRequest.bind(self.connector, self.roomId), self.roomId)
            if (self.isTourney) {
              self.getTourneyLobby()
            }
            ErrorHandler.addBreadcrumb(`TableStore::initialize - Room Joined, roomId: ${self.serverAddress}|${self.roomId}`)
          } else {
            self.connector.connected = false
            self.connect()
          }
        }

        if (self.initialized && !self.replacingTableInitialized) {
          ErrorHandler.addBreadcrumb(
            `TableStore::initialize - Setting replacing table flag true, roomId: ${self.serverAddress}|${self.roomId}`
          )
          self.setReplacingTableInitialized(true)
        }
      }
    }
  }),

  getGamePlayerStats: flow(function *(users: StatsUsersInterface[]) {
    try {
      if (!users?.length) {
        return
      } // fix for NGEB-4993, NGEB-5922
      Logger.log(`TableStore::getGamePlayerStats - roomId: ${self.serverAddress}|${self.roomId}, users: ${JSON.stringify(users)}`)
      const userIds = users.map((user) => Number(user.userId))
      // if (self.isTourney) {
      //   PokerModalUserInfoUtils.getCareerStats(userIds, CareerStatsFilterType.ALL_TIME, [CareerStatsType.TOURNAMENT_CAREER_STATS])
      // }
      const statsPeriod = Number(self.rootStore.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.defaultPeriod || 7)

      const gameType: SHOTS_GAME_STATS_GAME_TYPE = PokerModalUserInfoUtils.getShotsGameType(
        self.isTourney,
        self.isZoom,
        self.isTableAllInFold
      )
      const myCareerStats: ShotsGameStatsUserData = yield self.rootStore.MyCareerStore.getShotsPokerGameStats(
        gameType,
        userIds,
        [Number(self.room.roomProperties.miniGameTypeId)],
        statsPeriod
      )

      users.forEach((user) => {
        if (user?.userId !== self.rootStore.AuthStore?.userId) {
          const pokerStatsKey = getPokerStatsKey(gameType, user?.userId, self.room.roomProperties.miniGameTypeId, statsPeriod)
          const data: ShotsGameStatsInterface = myCareerStats?.[pokerStatsKey] || ({} as ShotsGameStatsInterface)
          const vpip = self.isTableAllInFold ? data?.allin || '' : data?.vpip || ''
          self.room?.fireAnimationEvent('table-update-vpip', { seatId: user.seatId, userId: user?.userId, vpip, timestamp: Date.now() })
        }
      })
    } catch (error) {
      Logger.error(`TableStore::getGamePlayerStats - roomId: ${self.serverAddress}|${self.roomId}, error: ${error}`, error)
    }
  }),

  getGameAICStatus: flow(function *(users: StatsUsersInterface[], showPowerUpAnimation: boolean, powerUpAnimationEnded: boolean) {
    try {
      if (!users?.length) {
        return
      }
      Logger.log(`TableStore::getGameAICStatus - roomId: ${self.serverAddress}|${self.roomId}, users: ${JSON.stringify(users)}`)
      const userIds: number[] = []
      users.forEach((user) => {
        const isOpponent = self.c?.gameState.userSeatId !== user?.seatId

        // [Manish] handle case of anonymous table when userId of self-player is 0
        if (self.c?.gameState.gameAnonymous && isOpponent) {
          self.room?.fireAnimationEvent('table-update-latest-aic-status', { seatId: user.seatId, userId: 0, data: {}, timestamp: Date.now() })
        } else if (self.c?.gameState.gameAnonymous && !isOpponent) {
          userIds.push(self.rootStore.AuthStore?.userId)
          user.userId = self.rootStore.AuthStore?.userId
        } else if (!self.c?.gameState.gameAnonymous || !isOpponent) {
          userIds.push(user?.userId)
        }
      })

      if (!userIds.length) {
        return
      }

      const usersAICData: IAICMultipleMemberData | undefined = yield self.rootStore.AICStore.fetchUserAICData(userIds, self.isTourney)
      if (!usersAICData) {
        return
      }

      users.forEach((user) => {
        const data: IAICMemberData = usersAICData?.[user.userId] || ({} as IAICMemberData)
        data.isOpponent = self.c?.gameState.userSeatId !== user?.seatId
        data.isTourney = self.isTourney
        const isPlayerAicMember = usersAICData?.[user.userId]?.aicActiveMember
          ? new Date(usersAICData?.[user.userId]?.membershipExpiryDate).getTime() > Date.now()
          : false
        const isPlayerPowerActive = usersAICData?.[user.userId]?.isPowerActive
          ? new Date(usersAICData?.[user.userId]?.powerUpEndTime).getTime() > Date.now()
          : false
        data.aicActiveMember = isPlayerAicMember
        data.isPowerActive = self.isTourney ? false : isPlayerPowerActive
        data.showPowerUpAnimation = self.isTourney ? false : showPowerUpAnimation
        data.powerUpAnimationEnded = self.isTourney ? false : powerUpAnimationEnded
        self.room?.fireAnimationEvent('table-update-latest-aic-status', { seatId: user.seatId, userId: user?.userId, data, timestamp: Date.now() })
      })
    } catch (error) {
      Logger.error(`TableStore::getGameAICStatus - roomId: ${self.serverAddress}|${self.roomId}, error: ${error}`, error)
    }
  }),

  getUserBalanceInfo: flow(function *() {
    Logger.log(`TableStore::getUserBalanceInfo - roomId: ${self.serverAddress}|${self.roomId}`)
    return yield self.room.getUserBalanceInfo()
  }),

  replaceTable: flow(function *(roomId: number) {
    // Not applicable for NGE
    yield delay(10)
    ErrorHandler.addBreadcrumb(`TableStore::replaceTable - Not Handled for NGE roomId: ${roomId}`)
  }),

  autoExitTable: (): void => {
    Logger.log(`TableStore::autoExitTable - roomId: ${self.serverAddress}|${self.roomId}`)
    self.rootStore.PokerTables.exitTable(self, false)
  },

  reconnectTable: flow(function *() {
    // Not applicable for zoom
  }),

  exit: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::exit - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
    try {
      if (self.isZoom) {
        self.leaveLobby()
      } else {
        self.c.quit()
      }
    } catch (error) {
      Logger.error(`TableStore::exit - roomId: ${self.serverAddress}|${self.roomId}, error: ${error}`, error)
    }
  },

  leaveLobby: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::leaveLobby - roomId: ${self.serverAddress}|${self.roomId}`)
    const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
    self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].leaveLobby(self.uniquePlayerId, zoomLobbyProperties.lobbyName)
  },

  quitLobby: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::quitLobby - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].quitLobby(self.uniquePlayerId, zoomLobbyProperties.lobbyName)
    } else {
      self.c.leaveSeat()
    }
  },

  destroy: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::destroy - roomId: ${self.serverAddress}|${self.roomId}`)
    destroy(self)
  },

  destroyConnector: (): void => {
    ErrorHandler.addBreadcrumb(`TableStore::destroyConnector - roomId: ${self.serverAddress}|${self.roomId}, isDummy: ${self.isDummy}`)
    if (!self.isDummy) {
      // self.connector.removeListener('connected', self.connectedListener)
      self.connector.removeListener('disconnected', self.disconnectedListener)
      self.connector.removeListener('connection_failed', self.disconnectedListener)
      self.connector.removeListener('login_success', self.connectedListener)
      self.connector.removeListener('room_join_error', self.roomJoinFailureListener)
      self.room.removeListener('auto_quit_table', self.quitTableListener)
      self.room.removeListener('zoom-lobby-player-status', self.sitOutListener)
    }
  }
})

const pokerTableSetActions = (self) => ({
  setConnectStatus: (value: number): void => {
    if (self.connectStatus !== value) self.connectStatus = value
    self.setConnected(value === CONNECT_STATUS.CONNECTED)
  },

  setInitialized: (value: boolean): void => {
    Logger.log(`TableStore::setInitialized - roomId ${self.serverAddress}|${self.roomId} - value ${value}`)
    if (self.initialized !== value) self.initialized = value
  },

  setReplacingTableInitialized: (value: boolean): void => {
    if (self.replacingTableInitialized !== value) self.replacingTableInitialized = value
  },

  setPointsReady: (value: boolean): void => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setBlocksReady: (value: boolean): void => {
    ErrorHandler.addBreadcrumb(`TableStore::setBlocksReady - roomId: ${self.serverAddress}|${self.roomId}`)
    if (self.blocksReady !== value) self.blocksReady = value
    if (self.blocksReady && self.replacingTableData) {
      self.changeToNewTable(self.replacingTableData)
    }
  },

  setBlocksVisible: (value: boolean): void => {
    if (self.blocksVisible !== value) self.blocksVisible = value
  },

  setHideBlocker: (value: boolean): void => {
    if (self.hideBlocker !== value) self.hideBlocker = value
  },

  setWillDestroy: (value: boolean): void => {
    if (value !== self.willDestroy) self.willDestroy = value
  },

  setForceActive: (value: boolean): void => {
    if (value !== self.forceActive) self.forceActive = value
  },

  setReplacingTable: (value: boolean): void => {
    if (value !== self.isReplacingTable) self.isReplacingTable = value
  },

  setUserSeated: (value: boolean): void => {
    if (value !== self.userSeated) self.userSeated = value
  },

  setUserAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string): void => {
    self.eventQueueManager.emit('model', 'table-set-user-avatar', { avatarId, activeAvatar, avatarExternalImage })
  },

  setConnected: (value: boolean): void => {
    if (value !== self.connected) self.connected = value
  },

  setTableTabTimer: (value: boolean): void => {
    self.userTabTimer = value
  },

  setGameId: (gameId: number): void => {
    self.gameId = gameId
  },

  setRoom: (room): void => {
    self.room = room
  },

  setIsJoiningSimilarTable: (value: boolean): void => {
    if (value !== self.isJoiningSimilarTable) self.isJoiningSimilarTable = value
  },

  setUserKickedOut: (kickedOut: boolean): void => {
    if (kickedOut !== self.userKickedOut) self.userKickedOut = kickedOut
  },

  setShiftingTable: (isShiftingTable: boolean): void => {
    if (isShiftingTable !== self.isShiftingTable) self.isShiftingTable = isShiftingTable
  },

  setTableClosed: (value: boolean): void => {
    if (value !== self.isTableClosed) self.isTableClosed = value
  },

  setTableExiting: (value: boolean): void => {
    if (value !== self.isTableExiting) self.isTableExiting = value
  },

  setPingDisconnect: (value: boolean): void => {
    if (value !== self.pingDisconnect) self.pingDisconnect = value
  }

})

const pokerTableEventActions = (self) => ({
  setShiftSeats: (value: number): void => {
    self.shiftSeatsProgress = value
  },

  closeTableBuyIn: (): void => {
    const timestamp = null
    self.eventQueueManager.emit('model', 'table-buy-in-hide', { timestamp })
  },

  unReserveSeat: (seatId: number): void => {
    const unReserveSeatState = {
      seatId: Number(seatId),
      status: 'none',
      timestamp: Date.now()
    }
    self.eventQueueManager.emit('model', 'table-player-status', unReserveSeatState)
  },

  async reJoinTable(): Promise<void> {
    ErrorHandler.addBreadcrumb(`TableStore::reJoinTable - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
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
          uniquePlayerId: self.sitOutRefId
        })
      }
    } else if (self.isTourney) {
      return await self.c.userSitOut(false, 2, null, self.roomId)
    } else {
      const currentUser = self.room.userList.find((user) => user.username === sfsLoginDetails.username)
      if (currentUser?.stake === 0 || (self.isTableAllInFold && currentUser?.stake < self.room?.roomProperties?.minbuyin)) {
        const commonMessageParams = {
          gameTableMessagesDetails: {
            id: 299,
            message: 'You need to add more chips to the table in order to continue.',
            timestamp: null,
            isAllInFold: self.isTableAllInFold
          },
          gameHandId: self.room.gameState.gameHandId
        }

        self.room.fireAnimationEvent('table-common-message-show', commonMessageParams)
      } else {
        return await self.c.userSitOut(false, 2, null, self.roomId)
      }
    }
  },

  async joinSimilarTable() {
    if (!self.c.gameState?.isPracticeGame && self.rootStore.AppStateStore.shouldShowRGModal()) {
      const { smallBlind, bigBlind, miniGameTypeId } = self.room.roomProperties
      self.rootStore?.AppStateStore.showRGModal(true, undefined, smallBlind, bigBlind, miniGameTypeId)
      return { isSuccess: false }
    }
    ErrorHandler.addBreadcrumb(`TableStore::joinSimilarTable - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
    if (self.isZoom) {
      if (self.userKickedOut) {
        return { navigateToLobby: true }
      } else {
        await self.rootStore.AuthStore.joinMainLobby()
        const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
        const tableBuyInSettings = self.rootStore.PokerTables.pokerTableSettings.tableBuyInSettings
        const isDefaultBuyInEnabled = self.rootStore.AppStaticConfigStore.gameSettingsConfig.defaultBuyinEnabled

        let buyInAmount = zoomLobbyProperties.minBuyIn
        if (tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN] && isDefaultBuyInEnabled) {
          buyInAmount = zoomLobbyProperties.maxBuyIn * (tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT] / 100)
        }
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
      await self.rootStore.AuthStore.joinMainLobby()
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
    ErrorHandler.addBreadcrumb(`TableStore::getProfitLossDetails - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getProfitLossDetails(
        self.uniquePlayerId,
        self.lobbyRoomName
      )
    } else {
      return await self.c.getProfitLossDetails()
    }
  },

  async getUserStatistics() {
    ErrorHandler.addBreadcrumb(`TableStore::getUserStatistics - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getUserStatistics(
        self.uniquePlayerId,
        self.lobbyRoomName
      )
    } else {
      return await self.c.getUserStatistics()
    }
  },

  async getGameHandHistory() {
    ErrorHandler.addBreadcrumb(`TableStore::getGameHandHistory - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}`)
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getGameHandHistory(
        self.uniquePlayerId,
        self.lobbyRoomName
      )
    } else if (self.isTourney && self.rootStore.AppStaticConfigStore?.tournamentConfig?.fetchTableHandHistoryFromAPI) {
      return await Api.getTournamentHandDetails(
        {
          user_id: self.rootStore.AuthStore.userId,
          tournament_id: self.tourneyId || self.c.gameState?.tourneyId,
          // optional keys with default values
          from: 0,
          size: 20,
          sort_by: 'hand_start_time',
          order_by: 'desc'
        }
      )
    } else {
      return await self.c.getGameHandHistory()
    }
  },

  async userSitOut(doSitOut: boolean, sitOutType: string) {
    ErrorHandler.addBreadcrumb(
      `TableStore::userSitOut - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}, doSitOut: ${doSitOut}, sitOutType: ${sitOutType}`
    )
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].userSitOut(
        doSitOut,
        sitOutType,
        self.uniquePlayerId,
        self.lobbyRoomName
      )
    } else {
      return await self.c.userSitOut(doSitOut, sitOutType, null, self.roomId)
    }
  },

  async getUserTopUpAvailability(seatId: number, isOverride: boolean) {
    ErrorHandler.addBreadcrumb(
      `TableStore::getUserTopUpAvailability - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}, seatId: ${seatId}, isOverride: ${isOverride}`
    )
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].getUserTopUpAvailability(
        seatId,
        isOverride,
        self.uniquePlayerId,
        self.lobbyRoomName
      )
    } else {
      return await self.c.getUserTopUpAvailability(seatId, isOverride, null, self.roomId)
    }
  },

  async topUpUserChips(topupAmount: number) {
    ErrorHandler.addBreadcrumb(
      `TableStore::topUpUserChips - roomId: ${self.serverAddress}|${self.roomId}, isZoom: ${self.isZoom}, topupAmount: ${topupAmount}`
    )
    if (self.isZoom) {
      const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
      return await self.rootStore.ngeLobbyConnector[zoomLobbyProperties.lobbyAddress].topUpUserChips(
        topupAmount,
        self.uniquePlayerId,
        self.lobbyRoomName
      )
    } else {
      return await self.c.topUpUserChips(topupAmount, null, self.roomId)
    }
  },

  setLastShownITMAwayPlace: (value: number): void => {
    self.lastShownITMAwayPlace = value
  },

  tourneyMicroNotificationShown: (): void => {
    self.lastTourneyMicroNotificationShownTime = Date.now()
  },

  canShowTourneyMicroNotification: (): boolean => {
    const {
      tableNudgeEnabled,
      tableNudgeInterval
    } = self.tableTournamentRankConfig

    if (tableNudgeEnabled && !self.isTableClosed) {
      const currentTime = Date.now()
      const timeDiff = currentTime - self.lastTourneyMicroNotificationShownTime
      return timeDiff > tableNudgeInterval
    }

    return false
  },

  checkForStateRestriction: (timeSpentToast: { title: string; initialIntervalMins: number; intervalMins: number }, takeSeatTimestamp: number): void => {
    const { initialIntervalMins, intervalMins, title } = timeSpentToast

    if (!self.nextStateRestrictionShowTime) {
      self.nextStateRestrictionShowTime = takeSeatTimestamp + (initialIntervalMins * 60 * 1000)
    }

    const nowTime = Date.now()
    if (nowTime >= self.nextStateRestrictionShowTime) {
      const minutesPlayed = Math.floor((nowTime - takeSeatTimestamp) / (intervalMins * 60000)) * intervalMins
      self.nextStateRestrictionShowTime = nowTime + (intervalMins * 60 * 1000)

      // show toast
      self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: title.replace('__TIME__', String(minutesPlayed)) }, STATE_RESTRICTION_TOASTER_OPTIONS)
      trackCustomEventFirebase(TRACK_EVENTS.GAME_STATE_RESTRICTION_TOAST_SHOWN, self.rootStore.AuthStore, { minutesPlayed })
    }
  },

  updateTourneyTheme: (from: string, duration?: number): void => {
    self.room?.updateTourneyTheme?.(from, duration)
  }

})

export type TableLbConfigType = {
  lbRankDelta: number
  tableMessageEnabled: boolean
  tableMessageInterval: number
  tableNudgeEnabled: boolean
  tableNudgeInterval: number
  ceilCoins: boolean
}

export type TournamentRankConfigType = {
  tableNudgeEnabled: boolean
  tableNudgeInterval: number
  rankJumpConfig: {
    remainingPlayersOdds: number
    minRankJump: number
  }
}

export interface CurrentTheme {
  backgroundType: string
  deskType: string
  frontCardType: DeckType
  backCardType: DeckType
}

const pokerTableViews = (self) => ({
  get tableIndex(): number {
    return self.rootStore.PokerTables?.openTables?.findIndex((table: { roomId: string }) => table.roomId === self.roomId)
  },

  get isAnimationShiftSeats(): boolean {
    return self.shiftSeatsProgress === SEAT_SHIFT_PROGRESS.IN_PROGRESS
  },

  get isAnimationShiftSeatsFinished(): boolean {
    return self.shiftSeatsProgress === SEAT_SHIFT_PROGRESS.COMPLETED
  },

  get c(): RoomHandler {
    return self.room
  },

  get isReconnecting(): boolean {
    return self.connectStatus === CONNECT_STATUS.RECONNECTING || self.connectStatus === CONNECT_STATUS.DISCONNECT
  },

  get tableThemeSettings(): CurrentTheme {
    const { backCardType, backgroundType, frontCardType } = self.rootStore.PokerTables.pokerTableSettings.tableThemeSettings
    const themeResult: CurrentTheme = {
      backCardType,
      backgroundType,
      frontCardType,
      deskType: backgroundType
    }

    if (self.isZoom) {
      themeResult.backgroundType = 'tourneyBackgroundZoom'
      themeResult.deskType = 'tourneyDeskZoom'
    } else if (self.isTableAllInFold) {
      themeResult.backgroundType = 'tourneyBackgroundAof'
      themeResult.deskType = 'tourneyDeskAof'
    }

    return themeResult
  },

  get isCannotConnect(): boolean {
    return self.connectStatus === CONNECT_STATUS.CANNOT_CONNECT
  },

  get isAlive(): boolean {
    return isAlive(self) && !self.isDetached
  },

  get isReady(): boolean {
    return (
      self.isTableClosed ||
      (isAlive(self) && ((self.connected && self.initialized) || self.isShiftingTable) && self.pointsReady && self.hideBlocker)
    )
  },

  get isActive(): boolean {
    return (
      isAlive(self) &&
      self.rootStore.PokerTables.isFocused && // If we want to force game table to be active, this flag takes over
      (self.forceActive ||
        // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
        self.rootStore.PokerTables.activeTable === self)
    )
  },

  get isAudible(): boolean {
    return (
      isAlive(self) &&
      config.ENABLE_AUDIO && // Sound not play any sounds if config is disabled
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isSoundSelected
    ) // Should ONLY play sounds if sound is selected in settings modal
  },

  get isEmojiAudible(): boolean {
    return (
      isAlive(self) &&
      config.ENABLE_AUDIO && // Sound not play any sounds if config is disabled
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isEmojiSoundSelected
    ) // Should ONLY play emoji sounds if sound is selected in settings modal
  },

  get isSoundAllowed(): boolean {
    return (
      isAlive(self) &&
      self.rootStore.PokerTables.isSoundSelected
    ) // Should ONLY play sounds if sound is selected in settings modal
  },

  get canVibrate(): boolean {
    return (
      isAlive(self) &&
      self.rootStore.PokerTables.isReady && // Sound not vibrate if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not vibrate if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY vibrate for an active table
      self.rootStore.PokerTables.isVibrationSelected
    ) // Should ONLY vibrate if vibration is selected in settings modal
  },

  get isVibrationAllowed(): boolean {
    return (
      isAlive(self) &&
      self.rootStore.PokerTables.isVibrationSelected
    ) // Should ONLY vibrate if vibration is selected in settings modal
  },

  get lobbyRoomName(): string {
    return joinedZoomLobby.get(self.zoomConfigId)?.lobbyName
  },

  get numberOfCards(): number {
    return GameVariantsCards[self.gameId]
  },

  get isPracticeTable(): boolean {
    return self.coinTypeId === COIN_TYPE.PRACTICE
  },

  get isPrivateTable(): boolean {
    return self.lobbyId === LOBBY_ID.PRIVATE_TABLE
  },

  get isTableAllInFold(): boolean {
    return self.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
  },

  get isTourney(): boolean {
    return ![LOBBY_ID.RING_GAME, LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD, LOBBY_ID.PRIVATE_TABLE].includes(self.lobbyId)
  },

  get isZoom(): boolean {
    return LOBBY_ID.ZOOM_GAME === self.lobbyId
  },

  get isOFC(): boolean {
    return self.lobbyId === LOBBY_ID.OPEN_FACE
  },

  get configId(): number {
    return self.room?.roomProperties?.configId
  },

  get isTutorial(): boolean {
    return LOBBY_ID.TUTORIAL === self.lobbyId
  },

  get isSuperHoldem(): boolean {
    return self.gameId === GAME_ID.SUPER_HOLD_EM
  },

  get isPLO(): boolean {
    return [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(self.gameId)
  },

  get isStackBB(): boolean {
    const pokerTables = self.rootStore?.PokerTables // fix for NGEB-5965
    return (
      (pokerTables?.isBBTourneySelected && self.isTourney) ||
      (pokerTables?.isBBCashGameSelected && !self.isTourney)
    )
  },

  get isLeaderboardEnabled(): boolean {
    return Device.isFull && !self.isTourney && !self.isTableClosed && !self.isTutorial && !self.isPracticeTable && !self.isPrivateTable
  },

  get tableLbConfig(): TableLbConfigType {
    const config: TableLbConfigType = {
      lbRankDelta: 3,
      tableMessageEnabled: false,
      tableMessageInterval: 60000,
      tableNudgeEnabled: false,
      tableNudgeInterval: 60000,
      ceilCoins: false
    }
    if (self.rootStore.AppStaticConfigStore.leaderboardConfig?.tableMessageConfig && self.c.gameState?.gameBigBlind) {
      const blindsKey = Object.keys(self.rootStore.AppStaticConfigStore.leaderboardConfig.tableMessageConfig).find((key) =>
        key.includes(`_${self.c.gameState?.gameBigBlind}_`)
      )
      if (blindsKey) {
        const lbConfig = self.rootStore.AppStaticConfigStore.leaderboardConfig.tableMessageConfig[blindsKey]
        config.lbRankDelta = lbConfig.lbRankDelta ?? config.lbRankDelta
        config.tableMessageEnabled = lbConfig.tableMessageEnabled ?? config.tableMessageEnabled
        config.tableMessageInterval = lbConfig.tableMessageInterval ?? config.tableMessageInterval
        config.tableNudgeEnabled = lbConfig.tableNudgeEnabled ?? config.tableNudgeEnabled
        config.tableNudgeInterval = lbConfig.tableNudgeInterval ?? config.tableNudgeInterval
        config.ceilCoins = lbConfig.ceilCoins ?? config.ceilCoins
      }
    }
    return config
  },

  get currentStage(): TOURNAMENT_STAGE {
    return self.room?.currentStage || TOURNAMENT_STAGE.UNKNOWN
  },

  get multiDayType(): IMultiDayType {
    return self.room?.multiDayType || DefaultMultiDayType
  },

  get tourneyId(): number {
    return self.room?.roomProperties?.configId || 0
  },

  get tableTournamentRankConfig(): TournamentRankConfigType {
    const config: TournamentRankConfigType = {
      tableNudgeEnabled: false,
      tableNudgeInterval: 1000,
      rankJumpConfig: {
        minRankJump: 10,
        remainingPlayersOdds: 0.10
      }
    }

    const isEnabled = self.rootStore.AppStaticConfigStore.tournamentConfig?.tournamentNudgeConfig?.enabled ?? false
    const { stages } = self.rootStore.AppStaticConfigStore.tournamentConfig?.tournamentNudgeConfig ?? {}
    if (stages && self.room?.currentStage) {
      const stageConfig = stages[self.room.currentStage]
      config.tableNudgeEnabled = isEnabled && stageConfig.tableNudgeEnabled
      config.tableNudgeInterval = stageConfig.tableNudgeInterval ?? config.tableNudgeInterval
      config.rankJumpConfig = stageConfig.rankJumpConfig ?? config.rankJumpConfig
    }
    return config
  }
})

const pokerTableLeaderboardActions = (self) => ({
  setLbCurrentRank: (value: number): void => {
    self.lbCurrentRank = value
  },

  setLbWinnerData: (value: LeaderboardEventDataType | null): void => {
    self.lbWinnerData = value
  },

  setLeaderboardData: (value: LeaderboardDataType | null): void => {
    self.leaderboardData = value
  }
})

export const PokerTableViewNewModel = types
  .model('PokerTableViewNew')
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInstances)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .volatile(pokerTableLeaderboardState)
  .actions(pokerTableModelHooks)
  .actions(pokerTableSetActions)
  .actions(pokerTableEventActions)
  .actions(pokerTableLeaderboardActions)
  .views(pokerTableViews)

export type PokerTableViewNew = Instance<typeof PokerTableViewNewModel>

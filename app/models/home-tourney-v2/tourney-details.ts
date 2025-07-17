import {
  IBlindStructureData,
  IClubbedPrizeListData,
  ICombinedPrizeListData,
  IDynamicLobbyData,
  IObserveTable,
  IPrizeListData,
  IRankListData,
  ITableListData,
  ITicketsData,
  IUserDynamicLobbyData,
  IUserTourneyStatus,
  IWinnerListData,
  NGE_GENERIC_ERROR_CODES,
  ITourneySubscriptionData,
  TOURNAMENT_STAGE,
  TOURNAMENT_TYPE_MAP,
  TOURNAMENT_PRIZE_TYPE
} from '@baazi-games/connector-services'
import {
  COIN_TYPE,
  LOBBY_ID,
  MAX_OPEN_TABLES,
  REGISTER_ACTION,
  ROOM_JOIN_ERROR,
  SNACKBAR_STATUS,
  SnackbarDuration,
  ToasterPriority,
  TOURNEY_DETAILS_STATUS,
  TOURNEY_REG_TYPE,
  TourneyMicroNotificationType
} from '@constants'
import { PokerTableType } from '@models'

import { PokerTableViewNew } from '../poker-tables/poker-table-view-new'

import { Logger, RoomHandler, roomManager } from '@services'
import { translate } from '@translate'
import { AsyncQueueV2, GameLobbyUtils } from '@utils'
import { flow, Instance, types } from 'mobx-state-tree'
import { Alert } from 'react-native'

import { withRootStore } from '../extensions'
import { SnackbarData } from '../toaster'
import { ICreateTourneyNGE } from './home-tourney-details'

export enum TOURNEY_REQUESTS {
  TOURNEY_TICKETS = 'TOURNEY_TICKETS',
  DYNAMIC_LOBBY_DATA = 'DYNAMIC_LOBBY_DATA',
  USER_DYNAMIC_LOBBY_DATA = 'USER_DYNAMIC_LOBBY_DATA',
  RANK_LIST = 'RANK_LIST',
  TABLES_LIST = 'TABLES_LIST',
  PRIZE_LIST = 'PRIZE_LIST',
  WINNER_LIST = 'WINNER_LIST',
  USER_TOURNEY_STATUS = 'USER_TOURNEY_STATUS',
  TOURNAMENT_SUBSCRIPTION_DATA = 'TOURNAMENT_SUBSCRIPTION_DATA'
}

type TRequestIdentifier = {
  from: string
  timestamp: number
}

export type TLastFetchedTimestamps = {
  [key in TOURNEY_REQUESTS]: number
}

export const TOURNEY_REQUESTS_CACHE_DURATION: TLastFetchedTimestamps = {
  [TOURNEY_REQUESTS.TOURNEY_TICKETS]: 10 * 1000,
  [TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA]: 10 * 1000,
  [TOURNEY_REQUESTS.USER_DYNAMIC_LOBBY_DATA]: 10 * 1000,
  [TOURNEY_REQUESTS.RANK_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.TABLES_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.PRIZE_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.WINNER_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.USER_TOURNEY_STATUS]: 0,
  [TOURNEY_REQUESTS.TOURNAMENT_SUBSCRIPTION_DATA]: 0
}

const ErrorSnackbarOption: SnackbarOptions = {
  priority: ToasterPriority.HIGH,
  duration: SnackbarDuration.MEDIUM,
  translate: false
}

export type TTourneyRequestsReturnType = Promise<void | undefined | IDynamicLobbyData | IRankListData[] | ITableListData[] | ICombinedPrizeListData | IWinnerListData[] | IUserTourneyStatus | ITourneySubscriptionData>[]

const initialState = {
  satelliteList: [],
  parentTourney: undefined,
  tourneyTickets: undefined,
  dynamicLobbyData: {},
  userDynamicLobbyData: {},
  playerEntriesList: [],
  userTourneyStatusData: {},
  userTourneyStatusLoading: false,
  userTourneyStatusError: false,
  tableList: [],
  userTableMapping: {},
  prizeList: [],
  clubbedPrizeList: [],
  winnerList: [],
  stakeDetails: [],
  regMessage: '',
  isSuccess: false,
  connected: false,
  roomJoinQueue: new AsyncQueueV2(),
  lastFetchedTimestampTourneyDetails: 0,
  lastFetchedTimestampTourneyTickets: 0,
  lastFetchedTimestampDynamicLobbyData: 0,
  lastFetchedTimestampUserDynamicLobbyData: 0,
  lastFetchedTimestampRankList: 0,
  lastFetchedTimestampPrizeList: 0,
  lastFetchedTimestampTableList: 0,
  lastFetchedTimestampWinnerList: 0,
  discountData: {}
}

const tourneyDetailsProps = {
  serverUrl: types.string,
  screenIds: types.array(types.string),
  roomName: types.string
}

const tourneyDetailsInstances = () => ({
  room: null,
  detachEventHandler: null,
  connector: null,
  address: ''
})

const tourneyDetailsViews = (self) => ({
  get isVisible(): boolean {
    return !!self.regMessage
  },

  get shouldApplyPSLWorkaround(): boolean {
    const { isEnabled, isPSLWorkAroundEnabled } = self.rootStore.AppStaticConfigStore.pslConfig ?? {}
    const isPSL = self.room?.tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
    return isEnabled && isPSLWorkAroundEnabled && isPSL
  },

  get isRegistrationStuckTournament(): boolean {
    const { registrationStuckTourneyIds = [], registrationStuckTourneyTypeIds = [] } = self.rootStore.AppStaticConfigStore.tournamentConfig ?? {}
    const tournamentId = Number(self.dynamicLobbyData.tournamentId)
    return registrationStuckTourneyIds?.includes(tournamentId) || registrationStuckTourneyTypeIds?.includes(self.room?.tournamentTypeId)
  },

  get isRegistrationRequestPending(): boolean {
    if (self.isRegistrationStuckTournament) {
      const tournamentId = Number(self.dynamicLobbyData.tournamentId)
      const { stuckRegisterRequestInterval = 0 } = self.rootStore.AppStaticConfigStore.tournamentConfig ?? {}
      const tourneyLastRegisterRequestTimestamp = self.rootStore.AppStateStore.fsUserData.tourneyRegisterRequest?.[tournamentId]
      if (tourneyLastRegisterRequestTimestamp + stuckRegisterRequestInterval > Date.now()) {
        return true
      }
    }
    return false
  }

})

const tourneyDetailsHooks = (self) => ({
  afterAttach: (): void => {
    self.joinTourneyLobby({ from: 'afterAttach', timestamp: Date.now() })
  },

  beforeDetach: (): void => {
    Logger.info('TourneyDetailsV2::beforeDetach', self.address, self.roomName )
    self.room?.detachEventHandler()
    roomManager?.deleteRoom(self.roomName)
    self.connector?.leaveRoomRequest(self.roomName)
    self.connector = null
    self.room = null
    self.lastFetchedTimestampTourneyDetails = 0
    self.lastFetchedTimestampDynamicLobbyData = 0
    self.lastFetchedTimestampUserDynamicLobbyData = 0
    self.lastFetchedTimestampRankList = 0
    self.lastFetchedTimestampTableList = 0
    self.lastFetchedTimestampPrizeList = 0
    self.lastFetchedTimestampWinnerList = 0
  }
})

const tourneyDetailsActions = (self) => ({
  setData: (data: object): void => {
    if (data) {
      Object.keys(data).forEach((key: string) => (self[key] = data[key]))
    }
  },

  handleDynamicDataMicroInteraction: (table: PokerTableViewNew, data: IDynamicLobbyData): void => {

    if (table.canShowTourneyMicroNotification?.()) {
      Logger.info(`TourneyDetailsV2::handleDynamicDataMicroInteraction data ${JSON.stringify(data)} oldData ${JSON.stringify(self.dynamicLobbyData)}`)

      const paidPlacesAway = self.rootStore.AppStaticConfigStore.tournamentConfig?.tournamentNudgeConfig?.paidPlacesAway ?? 0 // set 0 if not present
      const currentStage: TOURNAMENT_STAGE = table?.currentStage || TOURNAMENT_STAGE.UNKNOWN
      const currentStageConfig = self.rootStore.AppStaticConfigStore.tournamentConfig?.tournamentNudgeConfig?.stages?.[currentStage] ?? {}

      const params = {
        type: '',
        data: {}
      }

      // check for ITM away
      const paidPlaces = data.paidPlaces ?? 0
      const remainingPlayerCount = data.remainingPlayerCount ?? 0
      const places = remainingPlayerCount - paidPlaces
      const isMultidayChild = self.dynamicLobbyData?.isMultiDay && !self.dynamicLobbyData?.isFinalDay

      if (currentStageConfig?.showPlacesLeftForITM && places > 0 && places <= paidPlacesAway && table.lastShownITMAwayPlace !== places && !isMultidayChild) {
        params.type = TourneyMicroNotificationType.PLACES_LEFT_FOR_ITM
        params.data = {
          rank: places
        }
        table.setLastShownITMAwayPlace?.(places)
      } else {
        const newTopRank = data.topRanks?.find(user => user.rank == 1)
        const oldTopRank = (self.dynamicLobbyData as IDynamicLobbyData).topRanks?.find(user => user.rank == 1)

        const oldNextPrize = self.dynamicLobbyData?.nextPrizeAmount
        const newNextPrize = data.nextPrizeAmount

        // check for Pay Jump
        if (currentStageConfig?.showPayJump && oldNextPrize && newNextPrize && oldNextPrize !== newNextPrize && remainingPlayerCount > 1 && !isMultidayChild) {
          params.type = data.nextPrizeCoinTypeId === COIN_TYPE.TICKET ? TourneyMicroNotificationType.PAY_JUMP_TICKET : TourneyMicroNotificationType.PAY_JUMP
          params.data = {
            price: newNextPrize,
            prizeType: data?.prizeType ?? TOURNAMENT_PRIZE_TYPE.MONEY
          }
        }
        // Check for Chips leader
        else if (currentStageConfig?.showChipLeaderChanged && oldTopRank?.playerName && newTopRank?.playerName !== oldTopRank?.playerName) {
          Logger.info(`TourneyDetailsV2:: CHIP_LEADER_CHANGED isLateRegistrationActive: ${data.isLateRegistrationActive} - currentStage: ${currentStage}`)

          // show CHIP_LEADER_CHANGED post late reg and IT or Final Table
          if (!data.isLateRegistrationActive) {
            params.type = TourneyMicroNotificationType.CHIP_LEADER_CHANGED
            params.data = {
              avatarId: newTopRank?.avatarId,
              username: newTopRank?.playerName
            }
          }
        }
      }

      if (params.type) {
        table.tourneyMicroNotificationShown?.()
        table.c?.fireAnimationEvent?.('table-tourney-notification-show', params)
        Logger.info(`TourneyDetailsV2::table-tourney-notification-show params: ${JSON.stringify(params)}`)
      }
    }
  },

  handleUserDynamicDataMicroInteraction: (table: PokerTableViewNew, data: IUserDynamicLobbyData): void => {
    const userSeated = table?.c.gameState?.userSeated ?? false
    if (userSeated && !data.isUserBurstout && table.canShowTourneyMicroNotification?.()) {
      Logger.info(`TourneyDetailsV2::handleUserDynamicDataMicroInteraction data ${JSON.stringify(data)} oldData ${JSON.stringify(self.userDynamicLobbyData)}`)

      const currentStage: TOURNAMENT_STAGE = table?.currentStage || TOURNAMENT_STAGE.UNKNOWN
      const currentStageConfig = self.rootStore.AppStaticConfigStore.tournamentConfig?.tournamentNudgeConfig?.stages?.[currentStage] ?? {}

      const oldRank = self.userDynamicLobbyData.myRank
      const newRank = data.myRank

      const rankDiff = Math.abs(oldRank - newRank)
      const { minRankJump, remainingPlayersOdds } = table.tableTournamentRankConfig?.rankJumpConfig ?? {}

      let rankChangeInterval = 999999 // max value

      if (minRankJump && remainingPlayersOdds) {
        rankChangeInterval = Math.max(remainingPlayersOdds * data.remainingPlayerCount, minRankJump)
      }

      if (oldRank && newRank && rankDiff >= rankChangeInterval && oldRank !== newRank) {
        const params = {
          type: '',
          data: { rank: rankDiff }
        }

        if (currentStageConfig?.showTopTenRank && newRank <= 10 && oldRank > 10) {
          params.type = TourneyMicroNotificationType.TOP_TEN_RANK
        } else if (currentStageConfig?.showRankUp && newRank < oldRank) {
          params.type = TourneyMicroNotificationType.RANK_UP
        } else if (currentStageConfig?.showRankDown) {
          params.type = TourneyMicroNotificationType.RANK_DOWN
        }

        if (params.type) {
          table?.tourneyMicroNotificationShown?.()
          table.c?.fireAnimationEvent('table-tourney-notification-show', params)
          Logger.info(`TourneyDetailsV2::table-tourney-notification-show params: ${JSON.stringify(params)}`)
        }
      }
    }
  },

  processTourneyTicketsData: (params: { tickets: ITicketsData[] }): void => {
    /**
     * ##WORKAROUND## [must be handled in BE in future]
     * IF multiple PSL tickets are available
     * show only first PSL ticket
     * hide any other Promo tickets if availabe
    */
    if (self.shouldApplyPSLWorkaround) {
      const pslTicket = params?.tickets?.find((ticket) => ticket.ticketType === 'TICKET_TYPE_PSL')
      if (pslTicket) {
        params.tickets = [pslTicket]
        self.setData({ tourneyTickets: params?.tickets ?? [] as ITicketsData[] })
        self.processUserTourneyStatus(self.userTourneyStatusData)
        return
      }
    }
    self.setData({ tourneyTickets: params.tickets as ITicketsData[] })
  },

  processDynamicLobbyData: (data: IDynamicLobbyData): void => {

    /**
     * ##WORKAROUND## [must be handled in BE in future]
     * if tournament is PSL make it a ticket only tournament
    */
    if (self.shouldApplyPSLWorkaround) {
      data = { ...data, registerCoinTypes: [8] } // 8 means ticket only tournament
    }

    if (data) {
      self.rootStore.PokerTables?.openTables?.forEach?.((table: PokerTableType) => {
        if (table.newGameEngine && table.isTourney && (table?.tourneyInfo as ICreateTourneyNGE)?.lobbyName === self.roomName) {
          table.c?.fireAnimationEvent('table-player-update-tourney-rank', data)
          table.c?.fireAnimationEvent('table-update-tournament-dynamic-data', data)
          self.handleDynamicDataMicroInteraction(table as PokerTableViewNew, data)
        }
      })
      self.setData({ dynamicLobbyData: data })
    }
  },

  processUserDynamicLobbyData: (data: IUserDynamicLobbyData): void => {
    if (data) {
      self.rootStore.PokerTables.openTables?.forEach?.((table: PokerTableType) => {
        if (table.newGameEngine && table.isTourney && (table?.tourneyInfo as ICreateTourneyNGE)?.lobbyName === self.roomName) {
          table.c?.fireAnimationEvent('table-details-show-tournament-rank', data)
          self.handleUserDynamicDataMicroInteraction(table as PokerTableViewNew, data)
        }
      })
      self.setData({ userDynamicLobbyData: data })
    }
  },

  processRankListData: (params: { playerEntriesList: Array<IRankListData> }): void => {
    if (params?.playerEntriesList) {
      self.setData({ playerEntriesList: params.playerEntriesList as Array<IRankListData> })
    }
  },

  processPrizeListData: (params: ICombinedPrizeListData): void => {
    if (params?.prizeList) {
      self.setData({ prizeList: params.prizeList as IPrizeListData[] })
    }
    if (params?.clubbedPrizeList) {
      self.setData({ clubbedPrizeList: params.clubbedPrizeList as IClubbedPrizeListData[] })
    }
  },

  processTableListData: (params: { tableList: ITableListData[] }): void => {
    if (params?.tableList) {
      self.setData({ tableList: params.tableList as ITableListData[] })
    }
  },

  processWinnerListData: (params: { winnerList: IWinnerListData[] }): void => {
    if (params?.winnerList) {
      self.setData({ winnerList: params.winnerList as IWinnerListData[] })
    }
  },

  processGoToTable: (params): void => {
    if (params?.table) {
      const previousTable = self.rootStore.PokerTables.openTables?.find(
        (table: PokerTableType) => table.roomId === params.table.previousTableName
      )
      const alreadyOpenTable = self.rootStore.PokerTables.openTables?.find(
        (table: PokerTableType) => table.roomId === params.table.roomId
      )

      if (alreadyOpenTable) {
        GameLobbyUtils.navigateToTableNavigator([params.table], false)
        if (previousTable && previousTable !== alreadyOpenTable) {
          previousTable?.setTableExiting(true)
          // Added setTimeout so that we navigate first and then exit the table
          setTimeout(() => self.rootStore.PokerTables.exitTable(previousTable, true), 60)
        }
      } else if (previousTable) {
        previousTable.tableShift(params.table)
      } else if (self.rootStore.PokerTables.openTables?.length < MAX_OPEN_TABLES) {
        GameLobbyUtils.navigateToTableNavigator([params.table], true)
      } else {
        Alert.alert(translate('tableTourneyMessages.tournamentStarting'), translate('tableTourneyMessages.couldNotStartTourney'))
      }
    }
  },

  setRegStatus: (regMessage: string): void => {
    self.regMessage = regMessage
  },

  resetRegMessage: (): void => {
    self.regMessage = ''
  },

  setIsSuccess: (value: boolean): void => {
    self.isSuccess !== value && (self.isSuccess = value)
  },

  setStakeDetails: (data: IBlindStructureData[]): void => {
    self.setData({ stakeDetails: data })
  },

  processUserTourneyStatus: (data: IUserTourneyStatus): void => {
    if (data && Object.keys(data).length) {
      /**
       * ##WORKAROUND## [must be handled in BE in future]
       * if tournament is PSL change user status to ticket unavailable
       * if all tickets exhausted
      */
      if (self.shouldApplyPSLWorkaround) {
        const blackListStatus = [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG, TOURNEY_DETAILS_STATUS.BUY_CHIPS]
        if (!self.tourneyTickets?.length && blackListStatus.includes(data?.userTournamentStatus)) {
          data.userTournamentStatus = TOURNEY_DETAILS_STATUS.TICKET_UNAVAILABLE
        }
        if (data.userTournamentStatus === TOURNEY_DETAILS_STATUS.TICKET_UNAVAILABLE && !self.rootStore.PSLStore?.userTickets?.isClaimed) {
          data.userTournamentStatus = TOURNEY_DETAILS_STATUS.PSL_TICKET_CLAIM
        }
      }
      if ([TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(data.userTournamentStatus) && self.isRegistrationRequestPending) {
        data.userTournamentStatus = TOURNEY_DETAILS_STATUS.REGISTER_REQUEST_IN_PROCESS
      }

      self.setData({ userTourneyStatusData: data })
    }
  },

  processTourneySubscriptionData: (data: ITourneySubscriptionData): void => {
    if (data) {
      self.setData({ discountData: data })
    }
  },

  handleLobbyEvent: (_type: string, event: string, params: any): void => {
    Logger.log(`TourneyDetailsV2::handleLobbyEvent - event: ${event}, params: ${JSON.stringify(params)}`)
    try {
      if (event === 'tourney-tickets') {
        self.processTourneyTicketsData(params)
      } else if (event === 'tourney-dynamic-lobby-data') {
        self.processDynamicLobbyData(params)
      } else if (event === 'tourney-user-dynamic-lobby-data') {
        self.processUserDynamicLobbyData(params)
      } else if (event === 'tourney-table-list-update') {
        self.processTableListData(params)
      } else if (event === 'tourney-winner-list-update') {
        self.processWinnerListData(params)
      } else if (event === 'tourney-prize-list-update') {
        self.processPrizeListData(params)
      } else if (event === 'tourney-rank-list-update') {
        self.processRankListData(params)
      } else if (event === 'user-tourney-status') {
        self.processUserTourneyStatus(params)
      } else if (event === 'tourney-subscription-data') {
        self.processTourneySubscriptionData(params)
      } else if (event === 'go-to-table') {
        self.processGoToTable(params)
      }
    } catch (error) {
      Logger.error(`TourneyDetailsV2::handleLobbyEvent - event: ${event}, params: ${JSON.stringify(params)}, error:`, error)
    }
  },

  joinTourneyLobby: flow(function *(requestIdentifier?: TRequestIdentifier) {
    Logger.info(
      `TourneyDetailsV2::joinTourneyLobby - connectorConnected: ${self.connector?.connected}, address: ${self.address} roomName: ${self.roomName}`
    )
    try {
      if (!self.connector?.connected) {
        self.address = self.serverUrl.split(';')[0]
        Logger.log(`TourneyDetailsV2::joinTourneyLobby - address: ${self.address} roomName: ${self.roomName}`)
        const { zone, useSSL } = self.rootStore.AppStateStore.ngeEnvironmentTourney ?? {}
        self.connector = yield self.rootStore.AuthStore.joinTourneyCommunicationServer(self.address, zone, useSSL)
        Logger.log(`TourneyDetailsV2::joinTourneyLobby - connected, address: ${self.address} roomName: ${self.roomName}`)
      }

      // TODO: Verify if below is resolving all room join requests one by one
      yield self.roomJoinQueue.enqueue(
        self.roomJoinRequest.bind(self, requestIdentifier),
        `ROOM_NAME::${self.roomName}___FROM::${requestIdentifier?.from}___TIMESTAMP::${requestIdentifier?.timestamp}`
      )
      // yield self.roomJoinRequest(requestIdentifier)
    } catch (error) {
      Logger.error('TourneyDetailsV2::joinTourneyLobby - error:', error)
    }
  }),

  setRoomData: (roomId: string): void => {
    Logger.info('TourneyDetailsV2::setRoomData - ', self.roomName)
    self.room = roomManager.createRoom(roomId, roomId, new RoomHandler()).roomHandler
    self.room.setRoomData(self.connector?.sfs, self.connector?.sfs.getRoomByName(roomId), self.address)

    self.detachEventHandler?.()
    self.detachEventHandler = self.room.attachEventHandler(self.handleLobbyEvent)

    self.setStakeDetails((self.room?.blindStructure || []) as IBlindStructureData[])
  },

  roomJoinRequest: flow(function *(requestIdentifier?: TRequestIdentifier) {
    Logger.info('TourneyDetailsV2::roomJoinRequest - requestIdentifier', requestIdentifier)
    try {
      const roomObject = self.connector?.sfs?.getRoomByName(self.roomName)
      Logger.log(`TourneyDetailsV2::roomJoinRequest - roomObject: ${roomObject} - requestIdentifier`, requestIdentifier)
      if (!roomObject?.containsUser(self.connector?.sfs?.mySelf)) {
        Logger.info('TourneyDetailsV2::roomJoinRequest - room not joined, will send room join request - requestIdentifier', requestIdentifier)
        const roomId = self.roomName
        const result = yield self.connector.joinRoomRequest(roomId)
        const success = result?.success
        Logger.log('TourneyDetailsV2::roomJoinRequest - success - ', success, ' requestIdentifier - ', requestIdentifier, ' getRoomByName - ', !!self.connector?.sfs.getRoomByName(roomId), ' result - ', result)
        if (success || (result.errorCode === ROOM_JOIN_ERROR.ALREADY_JOINED && !self.room)) { // In case room already joined and self.room object not assigned
          self.setRoomData(roomId)
        }
      } else {
        Logger.log('TourneyDetailsV2::roomJoinRequest - Room already joined, roomName', self.roomName)

        if (!self.room) {
          Logger.log('TourneyDetailsV2::roomJoinRequest - Room already joined and self.room not assigned', self.roomName)
          self.setRoomData(self.roomName)
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::roomJoinRequest - error:', error)
    }
  }),

  getTourneyTickets: flow(function *() {
    Logger.info(`TourneyDetailsV2::getTourneyTickets - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getTourneyTickets', timestamp: Date.now() })
      Logger.info(`TourneyDetailsV2::getTourneyTickets - getTourneyTickets: ${self.room?.getTourneyTickets}`)
      if (self.room?.getTourneyTickets) {
        Logger.info('TourneyDetailsV2::getTourneyTickets - FETCHING_NEW')
        const result = yield self.room.getTourneyTickets({ user_id: self.rootStore.AuthStore.userId })
        if (result?.tickets) {
          return result.tickets as ITicketsData[]
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTourneyDetails - error:', error)
    }
    return [] as ITicketsData[]
  }),

  getDynamicLobbyData: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getDynamicLobbyData - connectorConnected: ${self.connector?.connected}`)

    try {
      yield self.joinTourneyLobby({ from: 'getDynamicLobbyData', timestamp: Date.now() })
      Logger.info(`TourneyDetailsV2::getDynamicLobbyData - getDynamicLobbyData: ${self.room?.getDynamicLobbyData}`)
      if (self.room?.getDynamicLobbyData) {
        const shouldRequest: boolean =
          forceFetch ||
          !self.dynamicLobbyData?.tournamentName ||
          Date.now() > self.lastFetchedTimestampDynamicLobbyData + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA]
        Logger.info(
          '\nTourneyDetailsV2::getDynamicLobbyData - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampDynamicLobbyData,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampDynamicLobbyData}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          Logger.info('TourneyDetailsV2::getDynamicLobbyData - FETCHING_NEW')
          const result = yield self.room.getDynamicLobbyData()
          if (result) {
            self.lastFetchedTimestampDynamicLobbyData = Date.now()
            self.setIsSuccess(true)
            return result as IDynamicLobbyData
          }
        } else {
          Logger.info('TourneyDetailsV2::getDynamicLobbyData - RETURN_FROM_CACHE')
          return self.dynamicLobbyData as IDynamicLobbyData
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getDynamicLobbyData - error:', error)
    }
    self.setIsSuccess(false)
    return undefined
  }),

  getUserDynamicLobbyData: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getUserDynamicLobbyData - connectorConnected: ${self.connector?.connected}`)

    try {
      yield self.joinTourneyLobby({ from: 'getUserDynamicLobbyData', timestamp: Date.now() })
      Logger.info(`TourneyDetailsV2::getUserDynamicLobbyData - getUserDynamicLobbyData: ${self.room?.getUserDynamicLobbyData}`)
      if (self.room?.getUserDynamicLobbyData) {
        const shouldRequest: boolean =
          forceFetch ||
          Date.now() >
            self.lastFetchedTimestampUserDynamicLobbyData + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.USER_DYNAMIC_LOBBY_DATA]
        Logger.info(
          '\nTourneyDetailsV2::getUserDynamicLobbyData - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampUserDynamicLobbyData,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.USER_DYNAMIC_LOBBY_DATA]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampUserDynamicLobbyData}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          Logger.info('TourneyDetailsV2::getUserDynamicLobbyData - FETCHING_NEW')
          const result = yield self.room.getUserDynamicLobbyData()
          if (result) {
            self.lastFetchedTimestampUserDynamicLobbyData = Date.now()
            return result as IUserDynamicLobbyData
          }
        } else {
          Logger.info('TourneyDetailsV2::getUserDynamicLobbyData - RETURN_FROM_CACHE')
          return self.userDynamicLobbyData
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getUserDynamicLobbyData - error:', error)
    }
    return undefined
  }),

  getTableListNew: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getTableListNew - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getTableListNew', timestamp: Date.now() })
      if (self.room?.getTableList) {
        const shouldRequest: boolean =
          forceFetch || Date.now() > self.lastFetchedTimestampTableList + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.TABLES_LIST]
        Logger.info(
          '\nTourneyDetailsV2::getTableListNew - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampTableList,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.TABLES_LIST]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampTableList}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          Logger.info('TourneyDetailsV2::getTableListNew - FETCHING_NEW')
          const result = yield self.room.getTableList()
          if (result) {
            self.lastFetchedTimestampTableList = Date.now()
            return (result.tableList || []) as ITableListData[]
          }
        } else {
          Logger.info('TourneyDetailsV2::getTableListNew - RETURN_FROM_CACHE')
          return self.tableList as ITableListData[]
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTableListNew - error:', error)
    }
    return [] as ITableListData[]
  }),

  getRankListNew: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getRankListNew - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getRankListNew', timestamp: Date.now() })
      if (self.room?.getRankList) {
        const shouldRequest: boolean =
          forceFetch || Date.now() > self.lastFetchedTimestampRankList + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.RANK_LIST]
        Logger.info(
          '\nTourneyDetailsV2::getRankListNew - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampRankList,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.RANK_LIST]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampRankList}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          Logger.info('TourneyDetailsV2::getRankListNew - FETCHING_NEW')
          const result = yield self.room.getRankList()
          if (result) {
            self.lastFetchedTimestampRankList = Date.now()
            return (result.playerEntriesList || []) as IRankListData[]
          }
        } else {
          Logger.info('TourneyDetailsV2::getRankListNew - RETURN_FROM_CACHE')
          return self.playerEntriesList
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getRankListNew - error:', error)
    }
    return [] as IRankListData[]
  }),

  getPrizeListNew: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getPrizeListNew - connectorConnected: ${self.connector?.connected} - forceFetch: ${forceFetch}`)
    try {
      yield self.joinTourneyLobby({ from: 'getPrizeListNew', timestamp: Date.now() })
      if (self.room?.getPrizeList) {
        const shouldRequest: boolean =
          forceFetch || Date.now() > self.lastFetchedTimestampPrizeList + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.PRIZE_LIST]
        Logger.info(
          '\nTourneyDetailsV2::getPrizeListNew - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampPrizeList,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.PRIZE_LIST]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampPrizeList}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          Logger.info('TourneyDetailsV2::getPrizeListNew - FETCHING_NEW')
          const result: ICombinedPrizeListData = yield self.room.getPrizeList()
          if (result) {
            self.lastFetchedTimestampPrizeList = Date.now()
            return {
              clubbedPrizeList: (result.clubbedPrizeList || []) as IClubbedPrizeListData[],
              prizeList: (result.prizeList || []) as IPrizeListData[]
            } as ICombinedPrizeListData
          }
        } else {
          Logger.info('TourneyDetailsV2::getPrizeListNew - RETURN_FROM_CACHE')
          return {
            clubbedPrizeList: self.clubbedPrizeList as IClubbedPrizeListData[],
            prizeList: self.prizeList as IPrizeListData[]
          } as ICombinedPrizeListData
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getPrizeListNew - error:', error)
    }
    return {
      clubbedPrizeList: [] as IClubbedPrizeListData[],
      prizeList: [] as IPrizeListData[]
    } as ICombinedPrizeListData
  }),

  getWinnerListNew: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getWinnerListNew - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getWinnerListNew', timestamp: Date.now() })
      if (self.room?.getWinnerList) {
        const shouldRequest: boolean =
          forceFetch || Date.now() > self.lastFetchedTimestampWinnerList + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.WINNER_LIST]
        Logger.info(
          '\nTourneyDetailsV2::getWinnerListNew - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampWinnerList,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.WINNER_LIST]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampWinnerList}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          Logger.info('TourneyDetailsV2::getWinnerListNew - FETCHING_NEW')
          const result = yield self.room.getWinnerList()
          if (result) {
            self.lastFetchedTimestampWinnerList = Date.now()
            return (result.winnerList || []) as IWinnerListData[]
          }
        } else {
          Logger.info('TourneyDetailsV2::getWinnerListNew - RETURN_FROM_CACHE')
          return (self.winnerList || []) as IWinnerListData[]
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getWinnerListNew - error:', error)
    }
    return [] as IWinnerListData[]
  }),

  getUserTourneyStatus: flow(function *() {
    Logger.info(`TourneyDetailsV2::getUserTourneyStatus - connectorConnected: ${self.connector?.connected}`)
    try {
      self.userTourneyStatusLoading = true
      self.userTourneyStatusError = false
      yield self.joinTourneyLobby({ from: 'getUserTourneyStatus', timestamp: Date.now() })
      Logger.info(`TourneyDetailsV2::getUserTourneyStatus - getUserTourneyStatus: ${self.room?.getUserTourneyStatus}`)
      if (self.room?.getUserTourneyStatus) {
        const result: IUserTourneyStatus = yield self.room.getUserTourneyStatus({ userId: self.rootStore.AuthStore.userId })
        if (!result) {
          self.userTourneyStatusError = true
        }
        return result
      }
    } catch (error) {
      self.userTourneyStatusError = true
      Logger.error('TourneyDetailsV2::getUserTourneyStatus - error:', error)
    } finally {
      self.userTourneyStatusLoading = false
    }
    return undefined
  }),

  getTourneySubscriptionData: flow(function *() {
    Logger.info(`TourneyDetailsV2::getTourneySubscriptionData - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getTourneySubscriptionData', timestamp: Date.now() })
      Logger.info(`TourneyDetailsV2::getTourneySubscriptionData - getTourneySubscriptionData: ${self.room?.getTourneySubscriptionData}`)
      if (self.room?.getTourneySubscriptionData) {
        const result: ITourneySubscriptionData = yield self.room.getTourneySubscriptionData({ userId: self.rootStore.AuthStore.userId })
        return result
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTourneySubscriptionData - error:', error)
    }
    return undefined
  }),

  setTourneyRegistration: flow(function *(action: REGISTER_ACTION, ticketId?: number, buyinAmount?: number) {
    Logger.info(`TourneyDetailsV2::setTourneyRegistration - action: ${action}, buyinAmount: ${buyinAmount}, ticketId: ${ticketId}`)
    try {
      let method = TOURNEY_REG_TYPE.CASH
      if (ticketId) {
        method = TOURNEY_REG_TYPE.TICKETS
      }
      yield self.joinTourneyLobby({ from: 'setTourneyRegistration', timestamp: Date.now() })
      const userTournamentStatus: number = self.userTourneyStatusData?.userTournamentStatus || 1
      const toRegister = action === REGISTER_ACTION.REGISTER && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(userTournamentStatus)
      if (self.isRegistrationStuckTournament){
        const tournamentId = Number(self.dynamicLobbyData.tournamentId)
        if (toRegister) {
          self.rootStore.AppStateStore.updateTourneyRegisterTimestamp(tournamentId, Date.now())
          self.setData({
            userTourneyStatusData: {
              ...(self.userTourneyStatusData || {}),
              userTournamentStatus: TOURNEY_DETAILS_STATUS.REGISTER_REQUEST_IN_PROCESS
            }
          })

          self.room.registerTourney(
            self.roomName,
            method,
            toRegister,
            userTournamentStatus === TOURNEY_DETAILS_STATUS.LATE_REG,
            self.userTourneyStatusData?.isUserBurstOut,
            buyinAmount,
            ticketId
          )

          self.getTourneyTickets()
          self.getUserTourneyStatus()
          return
        } else {
          self.rootStore.AppStateStore.updateTourneyRegisterTimestamp(tournamentId, 0)
        }
      }

      const response = yield self.room.registerTourney(
        self.roomName,
        method,
        toRegister,
        userTournamentStatus === TOURNEY_DETAILS_STATUS.LATE_REG,
        self.userTourneyStatusData?.isUserBurstOut,
        buyinAmount,
        ticketId
      )
      self.getTourneyTickets()

      yield self.getUserTourneyStatus()
      if (response?.success) {
        self.setRegStatus(response?.message || '')
      } else {
        if (response.errorcode !== 6001) {
          self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: response.message || '' }, { translate: false })
        }
      }
      return response
    } catch (error) {
      Logger.error('TourneyDetailsV2::setTourneyRegistration - error:', error)
    }
  }),

  showSnackbarError: (errorMessage: string): void => {
    self.rootStore.ToasterStore.showSnackbar({
      status: SNACKBAR_STATUS.PENDING,
      error: errorMessage
    } as SnackbarData, ErrorSnackbarOption)
  },

  joinMyTable: flow(function *() {
    Logger.log('TourneyDetailsV2::joinMyTable')
    try {
      yield self.joinTourneyLobby()
      self.room.joinMyTable(self.roomName)
    } catch (error) {
      Logger.error('TourneyDetailsV2::joinMyTable - error:', error)
    }
  }),

  openTableWithUserId: flow(function *(userId: number) {
    Logger.log(`TourneyDetailsV2::openTableWithUserId - connectorConnected: ${self.connector?.connected} - userId: ${userId}`)
    try {
      self.rootStore?.setIsTableOpening(true)
      yield self.joinTourneyLobby({ from: 'openTableWithUserId', timestamp: Date.now() })
      if (self.room?.observeTableRequest) {
        const result: IObserveTable = yield self.room.observeTableRequest({ userId })
        if (result?.isSuccess && result?.tableId && result?.serverAddress && result?.roomName) {
          const isOpenTable = self.rootStore.PokerTables.openTablesRoomIds.includes(result.roomName)
          if (!self.rootStore?.PokerTables?.canJoinTables && !isOpenTable) {
            return GameLobbyUtils.showAlert()
          }
          const openTable: OpenTableType = {
            tableId: result.tableId,
            serverAddress: result.serverAddress,
            roomId: result.roomName,
            uniquePlayerId: result.userId || userId,
            id: result.tableId,
            isZoom: false,
            coinTypeId: COIN_TYPE.CASH,
            newGameEngine: true,
            gameId: result.gameId || 1,
            numberOfSeats: result.numberOfSeats || 6,
            lobbyId: LOBBY_ID.TOURNAMENT
          }
          GameLobbyUtils.navigateToTableNavigator([openTable], true, true)
          return
        } else if (result?.errorCode === NGE_GENERIC_ERROR_CODES.PLAYER_NOT_SEATED) {
          self.showSnackbarError('No table found for this player')
          self.rootStore?.setIsTableOpening(false)
          return
        }
      }
    } catch (error) {
      Logger.error(`TourneyDetailsV2::openTableWithUserId - userId: ${userId} - error:`, error)
    }

    // Showing error as something has gone wrong if reached here
    self.showSnackbarError('Something went wrong while fetching user table. Please try again')
    self.rootStore?.setIsTableOpening(false)
  }),

  openTableWithRoomId: flow(function *(roomId?: string) {
    Logger.log(`TourneyDetailsV2::openTableWithRoomId - roomId: ${roomId}`)
    try {
      const isOpenTable = self.rootStore.PokerTables.openTablesRoomIds.includes(roomId)
      if (!self.rootStore?.PokerTables?.canJoinTables && !isOpenTable) {
        return GameLobbyUtils.showAlert()
      }

      let tables: ITableListData[]
      if (self.tableList?.length) {
        tables = (self.tableList as ITableListData[])
      } else {
        tables = yield self.getTableListNew()
      }
      tables = tables.filter((table) => (roomId ? table.roomId === roomId : table.playerCount > 0))
        .filter((table) => table !== null)

      if (tables?.length) {
        const table = roomId ? tables[0] : tables[Math.floor(Math.random() * tables.length)]
        if (table?.tableId && table?.serverAddress && table?.roomId) {
          const openTable: OpenTableType = {
            tableId: table.tableId,
            serverAddress: table.serverAddress,
            roomId: table.roomId,
            uniquePlayerId: table.uniquePlayerId,
            id: table.id,
            isZoom: false,
            coinTypeId: COIN_TYPE.CASH,
            newGameEngine: true,
            gameId: table.gameId || 1,
            numberOfSeats: table.numberOfSeats || 6,
            lobbyId: LOBBY_ID.TOURNAMENT
          }
          GameLobbyUtils.navigateToTableNavigator([openTable], true, true)
          return
        }
      }

    } catch (error) {
      Logger.error('TourneyDetailsV2::openTableWithRoomId - error:', error)
    }
    self.showSnackbarError('Something went wrong while fetching user table. Please try again')
  })
})

export const TourneyDetailsV2Model = types
  .model('TourneyDetailsV2')
  .extend(withRootStore)
  .volatile(() => initialState)
  .volatile(tourneyDetailsInstances)
  .props(tourneyDetailsProps)
  .views(tourneyDetailsViews)
  .actions(tourneyDetailsActions)
  .actions(tourneyDetailsHooks)

export type TTourneyDetailsV2Type = Instance<typeof TourneyDetailsV2Model>

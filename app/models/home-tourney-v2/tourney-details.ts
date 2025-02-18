import {
  IBlindStructureData,
  IClubbedPrizeListData,
  ICombinedPrizeListData,
  IDynamicLobbyData,
  IPrizeListData,
  IRankListData,
  ITableListData,
  ITourneyDetails,
  IUserDynamicLobbyData,
  IUserTableListData,
  IUserTableMapping,
  IWinnerListData
} from '@baazi-games/connector-services'
import { MAX_OPEN_TABLES, REGISTER_ACTION, ROOM_JOIN_ERROR, SNACKBAR_STATUS, TOURNEY_DETAILS_STATUS, TOURNEY_REG_TYPE } from '@constants'
import { PokerTableType } from '@models'

import { Logger, RoomHandler, roomManager } from '@services'
import { translate } from '@translate'
import { AsyncQueueV2, GameLobbyUtils } from '@utils'
import { flow, Instance, types } from 'mobx-state-tree'
import { Alert } from 'react-native'

import { withEnvironment, withRootStore } from '../extensions'
import { ICreateTourneyNGE } from './home-tourney-details.ts'

export enum TOURNEY_REQUESTS {
  TOURNEY_DETAILS = 'TOURNEY_DETAILS',
  DYNAMIC_LOBBY_DATA = 'DYNAMIC_LOBBY_DATA',
  USER_DYNAMIC_LOBBY_DATA = 'USER_DYNAMIC_LOBBY_DATA',
  RANK_LIST = 'RANK_LIST',
  TABLES_LIST = 'TABLES_LIST',
  PRIZE_LIST = 'PRIZE_LIST',
  WINNER_LIST = 'WINNER_LIST',
}

type TRequestIdentifier = {
  from: string
  timestamp: number
}

export type TLastFetchedTimestamps = {
  [key in TOURNEY_REQUESTS]: number
}

export const TOURNEY_REQUESTS_CACHE_DURATION: TLastFetchedTimestamps = {
  [TOURNEY_REQUESTS.TOURNEY_DETAILS]: 10 * 1000,
  [TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA]: 10 * 1000,
  [TOURNEY_REQUESTS.USER_DYNAMIC_LOBBY_DATA]: 10 * 1000,
  [TOURNEY_REQUESTS.RANK_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.TABLES_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.PRIZE_LIST]: 10 * 1000,
  [TOURNEY_REQUESTS.WINNER_LIST]: 10 * 1000
}

export type TTourneyRequestsReturnType = Promise<void | undefined | IDynamicLobbyData | IRankListData[] | IUserTableListData | ICombinedPrizeListData | IWinnerListData[]>[]

const initialState = {
  tournamentDetails: {},
  dynamicLobbyData: {},
  userDynamicLobbyData: {},
  playerEntriesList: [],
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
  lastFetchedTimestampDynamicLobbyData: 0,
  lastFetchedTimestampUserDynamicLobbyData: 0,
  lastFetchedTimestampRankList: 0,
  lastFetchedTimestampPrizeList: 0,
  lastFetchedTimestampTableList: 0,
  lastFetchedTimestampWinnerList: 0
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
  }
})

const tourneyDetailsHooks = (self) => ({
  afterAttach: (): void => {
    self.joinTourneyLobby({ from: 'afterAttach', timestamp: Date.now() })
  },

  beforeDetach: (): void => {
    Logger.info('TourneyDetailsV2::beforeDetach', self.tournamentDetails?.tourneyName, self.address, self.roomName )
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
  setData: (data: ObjectType): void => {
    if (data) {
      Object.keys(data).forEach((key: string) => (self[key] = data[key]))
    }
  },

  processTourneyDetailsData: (params: { details: ITourneyDetails }): void => {
    if (params?.details) {
      self.setData({ tournamentDetails: params.details as ITourneyDetails })
    }
  },

  processDynamicLobbyData: (data: IDynamicLobbyData): void => {
    if (data) {
      self.rootStore.PokerTables.openTables?.forEach?.((table: PokerTableType) => {
        if (table.newGameEngine && table.isTourney && (table?.tourneyInfo as ICreateTourneyNGE)?.lobbyName === self.roomName) {
          table.c?.fireAnimationEvent('table-player-update-tourney-rank', data)
          table.c?.fireAnimationEvent('table-update-tournament-dynamic-data', data)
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
        }
      })
      self.setData({ userDynamicLobbyData: data })
    }
  },

  processRankListData: (params: { playerEntriesList: Array<IRankListData> }): void => {
    if (params?.playerEntriesList) {
      const entries = params.playerEntriesList as Array<IRankListData>
      const playerEntries: IRankListData[] = []
      entries.forEach((entry) => {
        playerEntries.push({
          userId: entry.userId,
          rank: entry.rank,
          walletAmount: entry.walletAmount,
          userName: entry.userName,
          bountyAmount: entry.bountyAmount,
          roomId: self.userTableMapping[entry.userId] || '',
          status: entry.status,
          instanceNumber: entry.instanceNumber || 0
        })
      })
      self.setData({ playerEntriesList: playerEntries })
    }
  },

  processPrizeListData: (params: { prizeList: IPrizeListData[]; clubbedPrizeList: IClubbedPrizeListData[] }): void => {
    if (params?.prizeList) {
      self.setData({ prizeList: params.prizeList as IPrizeListData[] })
    }
    if (params?.clubbedPrizeList) {
      self.setData({ clubbedPrizeList: params.clubbedPrizeList as IClubbedPrizeListData[] })
    }
  },

  processTableListData: (params: { tableList: ITableListData[]; userTableMapping: IUserTableMapping }): void => {
    if (params?.tableList) {
      self.setData({ tableList: params.tableList as ITableListData[] })
    }
    if (params?.userTableMapping) {
      self.setData({ userTableMapping: params.userTableMapping as IUserTableMapping })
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

  handleLobbyEvent: (_type: string, event: string, params: any): void => {
    Logger.info(`TourneyDetailsV2::handleLobbyEvent - event: ${event}, params: ${JSON.stringify(params)}`)
    try {
      if (event === 'tourney-details') {
        self.processTourneyDetailsData(params)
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
        Logger.info(`TourneyDetailsV2::joinTourneyLobby - address: ${self.address} roomName: ${self.roomName}`)

        self.connector = yield self.rootStore.AuthStore.joinTourCommLobby()
        Logger.info(`TourneyDetailsV2::joinTourneyLobby - connected, address: ${self.address} roomName: ${self.roomName}`)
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
      Logger.info(`TourneyDetailsV2::roomJoinRequest - roomObject: ${roomObject} - requestIdentifier`, requestIdentifier)
      if (!roomObject?.containsUser(self.connector?.sfs?.mySelf)) {
        Logger.info('TourneyDetailsV2::roomJoinRequest - room not joined, will send room join request - requestIdentifier', requestIdentifier)
        const roomId = self.roomName
        const result = yield self.connector.joinRoomRequest(roomId)
        const success = result?.success
        Logger.info('TourneyDetailsV2::roomJoinRequest - success - ', success, ' requestIdentifier - ', requestIdentifier, ' getRoomByName - ', !!self.connector?.sfs.getRoomByName(roomId), ' result - ', result)
        if (success || (result.errorCode === ROOM_JOIN_ERROR.ALREADY_JOINED && !self.room)) { // In case room already joined and self.room object not assigned
          self.setRoomData(roomId)
        }
      } else {
        Logger.info('TourneyDetailsV2::roomJoinRequest - Room already joined, roomName', self.roomName)

        if (!self.room) {
          Logger.info('TourneyDetailsV2::roomJoinRequest - Room already joined and self.room not assigned', self.roomName)
          self.setRoomData(self.roomName)
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::roomJoinRequest - error:', error)
    }
  }),

  getTourneyDetails: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getTourneyDetails - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getTourneyDetails', timestamp: Date.now() })
      Logger.info(`TourneyDetailsV2::getTourneyDetails - getTourneyDetails: ${self.room?.getTourneyDetails}`)
      if (self.room?.getTourneyDetails) {
        const shouldRequest: boolean =
          forceFetch ||
          !self.tournamentDetails?.tourneyName ||
          Date.now() > self.lastFetchedTimestampTourneyDetails + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.TOURNEY_DETAILS]
        console.log(
          '\nTourneyDetailsV2::getTourneyDetails - CACHE_CHECK',
          JSON.stringify(
            {
              lastFetchedTimestamp: self.lastFetchedTimestampTourneyDetails,
              currentTime: Date.now(),
              cacheDuration: `${TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.TOURNEY_DETAILS]}ms`,
              timeElapsed: `${Date.now() - self.lastFetchedTimestampTourneyDetails}ms`,
              shouldRequest,
              forceFetch
            },
            null,
            2
          )
        )

        if (shouldRequest) {
          console.warn('TourneyDetailsV2::getTourneyDetails - FETCHING_NEW')
          const result = yield self.room.getTourneyDetails()
          if (result?.details) {
            self.lastFetchedTimestampTourneyDetails = Date.now()
            self.setIsSuccess(true)
            return result.details as ITourneyDetails
          }
        } else {
          console.warn('TourneyDetailsV2::getTourneyDetails - RETURN_FROM_CACHE')
          return self.tournamentDetails as ITourneyDetails
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTourneyDetails - error:', error)
    }
    self.setIsSuccess(false)
    return undefined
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
        console.log(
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
          console.warn('TourneyDetailsV2::getDynamicLobbyData - FETCHING_NEW')
          const result = yield self.room.getDynamicLobbyData()
          if (result) {
            self.lastFetchedTimestampDynamicLobbyData = Date.now()
            self.setIsSuccess(true)
            return result as IDynamicLobbyData
          }
        } else {
          console.warn('TourneyDetailsV2::getDynamicLobbyData - RETURN_FROM_CACHE')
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
        console.log(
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
          console.warn('TourneyDetailsV2::getUserDynamicLobbyData - FETCHING_NEW')
          const result = yield self.room.getUserDynamicLobbyData()
          if (result) {
            self.lastFetchedTimestampUserDynamicLobbyData = Date.now()
            return result as IUserDynamicLobbyData
          }
        } else {
          console.warn('TourneyDetailsV2::getUserDynamicLobbyData - RETURN_FROM_CACHE')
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
        console.log(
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
          console.warn('TourneyDetailsV2::getTableListNew - FETCHING_NEW')
          const result = yield self.room.getTableList()
          if (result) {
            self.lastFetchedTimestampTableList = Date.now()
            return {
              tableList: (result?.tableList || []) as ITableListData[],
              userTableMapping: (result?.userTableMapping || {}) as IUserTableMapping
            } as IUserTableListData
          }
        } else {
          console.warn('TourneyDetailsV2::getTableListNew - RETURN_FROM_CACHE')
          return {
            tableList: self.tableList as ITableListData[],
            userTableMapping: self.userTableMapping as IUserTableMapping
          } as IUserTableListData
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTableListNew - error:', error)
    }
    return {
      tableList: [] as ITableListData[],
      userTableMapping: {} as IUserTableMapping
    } as IUserTableListData
  }),

  getRankListNew: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getRankListNew - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getRankListNew', timestamp: Date.now() })
      if (self.room?.getRankList) {
        const shouldRequest: boolean =
          forceFetch || Date.now() > self.lastFetchedTimestampRankList + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.RANK_LIST]
        console.log(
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
          console.warn('TourneyDetailsV2::getRankListNew - FETCHING_NEW')
          const result = yield self.room.getRankList()
          if (result) {
            const entries: IRankListData[] = result.playerEntriesList?.length ? result.playerEntriesList : []
            const playerEntriesList: IRankListData[] = []

            const tableListResult = yield self.getTableListNew()
            const userTableMapping = (tableListResult?.userTableMapping || {}) as IUserTableMapping

            entries.forEach((entry) => {
              playerEntriesList.push({
                userId: entry.userId,
                rank: entry.rank,
                walletAmount: entry.walletAmount,
                userName: entry.userName,
                bountyAmount: entry.bountyAmount,
                status: entry.status,
                roomId: userTableMapping[entry.userId] || '',
                instanceNumber: entry.instanceNumber || 0
              })
            })

            self.lastFetchedTimestampRankList = Date.now()
            return playerEntriesList
          }
        } else {
          console.warn('TourneyDetailsV2::getRankListNew - RETURN_FROM_CACHE')
          return self.playerEntriesList
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getRankListNew - error:', error)
    }
    return [] as IRankListData[]
  }),

  getPrizeListNew: flow(function *(forceFetch: boolean = false) {
    Logger.info(`TourneyDetailsV2::getPrizeListNew - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby({ from: 'getPrizeListNew', timestamp: Date.now() })
      if (self.room?.getPrizeList) {
        const shouldRequest: boolean =
          forceFetch || Date.now() > self.lastFetchedTimestampPrizeList + TOURNEY_REQUESTS_CACHE_DURATION[TOURNEY_REQUESTS.PRIZE_LIST]
        console.log(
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
          console.warn('TourneyDetailsV2::getPrizeListNew - FETCHING_NEW')
          const result = yield self.room.getPrizeList()
          if (result) {
            self.lastFetchedTimestampPrizeList = Date.now()
            return {
              clubbedPrizeList: (result?.clubbedPrizeList || []) as IClubbedPrizeListData[],
              prizeList: (result?.prizeList || []) as IPrizeListData[]
            } as ICombinedPrizeListData
          }
        } else {
          console.warn('TourneyDetailsV2::getPrizeListNew - RETURN_FROM_CACHE')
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
        console.log(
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
          console.warn('TourneyDetailsV2::getWinnerListNew - FETCHING_NEW')
          const result = yield self.room.getWinnerList()
          if (result) {
            self.lastFetchedTimestampWinnerList = Date.now()
            return (result.winnerList || []) as IWinnerListData[]
          }
        } else {
          console.warn('TourneyDetailsV2::getWinnerListNew - RETURN_FROM_CACHE')
          return (self.winnerList || []) as IWinnerListData[]
        }
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getWinnerListNew - error:', error)
    }
    return [] as IWinnerListData[]
  }),

  setTourneyRegistration: flow(function *(action: REGISTER_ACTION, ticketId?: number) {
    Logger.info(`TourneyDetailsV2::setTourneyRegistration - action: ${action}, ticketId: ${ticketId}`)
    try {
      let method = TOURNEY_REG_TYPE.CASH
      if ((self.tournamentDetails?.ticketAvailable && self.tournamentDetails?.isEntryTicket) || ticketId) {
        method = TOURNEY_REG_TYPE.TICKETS
      }
      yield self.joinTourneyLobby({from: 'setTourneyRegistration', timestamp: Date.now()})
      const tourneyStatus: number = self.tournamentDetails?.tourneyStatus || 0
      const toRegister =
        action === REGISTER_ACTION.REGISTER && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(tourneyStatus)
      const response = yield self.room.registerTourney(
        self.roomName,
        method,
        toRegister,
        tourneyStatus === TOURNEY_DETAILS_STATUS.LATE_REG,
        self.tournamentDetails?.userBustOut,
        ticketId
      )
      yield self.getTourneyDetails(true)
      if (response?.success) {
        self.setRegStatus(response?.message || '')
      } else {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: response.message || '' }, { translate: false })
      }
      return response
    } catch (error) {
      Logger.error('TourneyDetailsV2::setTourneyRegistration - error:', error)
    }
  }),

  joinMyTable: flow(function *() {
    Logger.info('TourneyDetailsV2::joinMyTable')
    try {
      yield self.joinTourneyLobby()
      self.room.joinMyTable(self.roomName)
    } catch (error) {
      Logger.error('TourneyDetailsV2::joinMyTable - error:', error)
    }
  }),

  observeTable: (roomId?: string): ITableListData | undefined => {
    Logger.info(`TourneyDetailsV2::observeTable - roomId: ${roomId}`)
    const tables: ITableListData[] = (self.tableList as ITableListData[])
      .filter((table) => (roomId ? table.roomId === roomId : table.playerCount > 0))
      .filter((table) => table !== null)

    if (tables.length) {
      const table = roomId ? tables[0] : tables[Math.floor(Math.random() * tables.length)]
      table.tourneyInfo = {
        tourneyId: self.tourneyId,
        serverUrl: self.tourneyId,
        tourneyName: self.tourneyName,
        lobbyName: self.roomName,
        screenId: `poker-table-${table.id}`
      }
      table.maxPlayers = table?.numberOfSeats || 6
      table.newGameEngine = true
      return table
    } else {
      Logger.info('TourneyDetailsV2::observeTable - Table not found / not supported')
    }
    return undefined
  }
})

export const TourneyDetailsV2Model = types
  .model('TourneyDetailsV2')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => initialState)
  .volatile(tourneyDetailsInstances)
  .props(tourneyDetailsProps)
  .views(tourneyDetailsViews)
  .actions(tourneyDetailsActions)
  .actions(tourneyDetailsHooks)

export type TTourneyDetailsV2Type = Instance<typeof TourneyDetailsV2Model>

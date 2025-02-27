import { flow, Instance, types } from 'mobx-state-tree'

import { Logger, RoomHandler, roomManager } from '@services'

import { withEnvironment, withRootStore } from '../extensions'
import { GAME_ID, MAX_OPEN_TABLES, REGISTER_ACTION, SNACKBAR_STATUS, TOURNEY_DETAILS_STATUS, TOURNEY_LIST_STATUS, TOURNEY_REG_TYPE } from '@constants'
import { GameLobbyUtils } from '@utils'
import { Alert } from 'react-native'
import { translate } from '@translate'
import { PokerTableType } from '@models'

interface PlayerEntry {
  rank: number
  walletAmount: number
  userName: string
  bountyAmount: number
  tableId: number
}

// TODO: Check for values which we aren't getting from game server (not set)
const initialState = {
  isLoading: true,
  description: '',
  prizeAmount: 0,
  reEntries: 0,
  status: TOURNEY_LIST_STATUS.ANNOUNCED,
  buyIn: 0,
  startingStake: 0,
  averageStake: 0,
  smallestStake: 0,
  largestStake: 0,
  breakIn: 0,
  isRegistrationDone: true,
  currentLevel: '',
  lateRegEndTime: 0,
  regStartTime: 0,
  regButtonType: 0,
  satelliteTourneyCount: 0,
  isRegistered: false, // not set
  tourneyStartTime: null,
  tourneyEndTime: null,
  isUserRegistered: false, // not set
  lateRegEndLevel: 0, // not set
  rebuyInCount: 0,
  rebuyEndLevel: 0,
  addonAvailable: false, // not set
  lateRegAvailable: false,
  remainingPlayers: 0,
  nextLevelIn: 0,
  tourneyStatus: null,
  tourneyName: '',
  addOnCount: 0,
  paidPlayers: 0, // not set
  isAddOnAvailable: false, // not set
  entrants: 0,
  isBounty: false, // not set
  playersEliminated: 0, // not set
  bountyCollected: 0, // not set
  regMessage: '',
  playerEntriesList: [],
  tableList: [],
  satelliteTourneyList: [],
  prizeList: [],
  winnerList: [],
  clubbedPrizeList: [],
  stakeDetails: [],
  parentTourneyDetails: [],
  buyInDetails: [],
  ticketAvailable: false,
  tickets: [],
  tourneyCoinType: 1,
  success: false,
  dealMakingEnabled: false, // not set
  dealMakingContinue: false, // not set
  dealDone: false, // not set
  isFinalDay: false, // not set
  isTourneyOnBreak: false,
  isEntryTicket: false,
  isReEntry: false,
  connected: false,
  rank: 0, // not set
  firstPrize: 0, // not set
  nextPrize: 0, // not set
  userTableMapping: {},
  tourneyDetails: {},
  tourneyId: 0,
  tournamentName: '',
  userBustOut: false,
  isReentryAllowed: false,
  bigBlind: 1,
  isBonusChipsAllowed: false,
  isSng: false,
  nextLevel: '',
  nextPrizeRank: 0,
  gameLevel: 0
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

  get satelliteTourneyCount(): number {
    return self.satelliteTourneyList.length || 0
  }
})

const tourneyDetailsHooks = (self) => ({

  beforeDetach: (): void => {
    Logger.info('TourneyDetailsV2::beforeDetach', self.tournamentName, self.address, self.roomName )
    self.room?.detachEventHandler()
    roomManager?.deleteRoom(self.roomName)
    self.connector?.leaveRoomRequest(self.roomName)
    self.connector = null
    self.room = null
  }
})

const tourneyDetailsActions = (self) => ({
  joinTourneyLobby: flow(function *() {
    Logger.info(`TourneyDetailsV2::joinTourneyLobby - connectorConnected: ${self.connector?.connected}, address: ${self.address} roomName: ${self.roomName}`)
    try {
      if (!self.connector?.connected) {
        self.address = self.serverUrl.split(';')[0]
        Logger.info(`TourneyDetailsV2::joinTourneyLobby - address: ${self.address} roomName: ${self.roomName}`)

        self.connector = yield self.rootStore.AuthStore.joinTourCommLobby()
        Logger.info(`TourneyDetailsV2::joinTourneyLobby - connected, address: ${self.address} roomName: ${self.roomName}`)
      }
      yield self.roomJoinRequest()
    } catch (error) {
      Logger.error('TourneyDetailsV2::roomJoinRequest - error:', error)
    }
  }),

  roomJoinRequest: flow(function *() {
    Logger.info('TourneyDetailsV2::roomJoinRequest')
    try {
      const roomObject = self.connector?.sfs?.getRoomByName(self.roomName)
      Logger.info(`TourneyDetailsV2::roomJoinRequest - roomObject: ${roomObject}`)
      if (!roomObject?.containsUser(self.connector?.sfs?.mySelf)) {
        Logger.info('TourneyDetailsV2::roomJoinRequest - room not joined, will send room join request')
        const roomId = self.roomName
        const result = yield self.connector.joinRoomRequest(roomId)
        const success = result?.success
        Logger.info(`TourneyDetailsV2::roomJoinRequest - success: ${success}`)
        if (success) {
          self.room = roomManager.createRoom(roomId, roomId, new RoomHandler()).roomHandler
          self.room.setRoomData(self.connector?.sfs, self.connector?.sfs.getRoomByName(roomId), self.address)

          self.detachEventHandler?.()
          self.detachEventHandler = self.room.attachEventHandler(self.handleLobbyEvent)

          self.setSuccess(true)
        }
      } else {
        Logger.info(`TourneyDetailsV2::roomJoinRequest - Room already joined, roomName: ${self.roomName}`)
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::roomJoinRequest - error:', error)
    }
  }),

  setData: (data: ObjectType): void => {
    data && Object.keys(data).forEach(key => (self[key] = data[key]))
  },

  setRegStatus: (data: ObjectType): void => {
    self.regMessage = data.regMessage
  },

  resetRegMessage: (): void => {
    self.regMessage = ''
  },

  setLoading: (value: boolean): void => {
    self.isLoading !== value && (self.isLoading = value)
  },

  setSuccess: (value: boolean): void => {
    self.success !== value && (self.success = value)
  },

  setRankList: (data: Array<ObjectType>): void => {
    self.playerEntriesList = data
  },

  setStakeDetails: (data: Array<ObjectType>): void => {
    self.stakeDetails = data
  },

  updateNextPrize: (): void => {
    const prizeLength = self.prizeList.length
    if (prizeLength && self.remainingPlayers) {
      let nextPrizeItem: { rank: number; amount: number }
      if (prizeLength <= self.remainingPlayers) {
        nextPrizeItem = self.prizeList[prizeLength - 1]
      } else {
        nextPrizeItem = self.prizeList.find((prize: { rank: number }) => prize.rank === self.remainingPlayers)
      }
      if (nextPrizeItem) {
        self.nextPrizeRank = nextPrizeItem.rank
        self.nextPrize = nextPrizeItem.amount
      }
    }
  },

  handleLobbyEvent: (type: string, event: string, params: any): void => {
    Logger.info(`TourneyDetailsV2::handleLobbyEvent - event: ${event}, params: ${JSON.stringify(params)}`)
    try {

      if (event === 'tourney-blind-structure') {
        self.setStakeDetails(params)
      } else if (event === 'tourney-details') {
        self.setData(params.details)
        self.setLoading(false)
      } else if (event === 'tourney-table-list-update') {
        self.tableList = params.tableList
        self.userTableMapping = params.userTableMapping
        self.largestStake = params.largestStake
        self.smallestStake = params.smallestStake
      } else if (event === 'tourney-winner-list-update') {
        self.winnerList = params.winnerList
      } else if (event === 'tourney-prize-list-update') {
        const tourneyDetails = self.tourneyDetails
        self.setData({ ...tourneyDetails, ...params })
        self.updateNextPrize()
        self.setLoading(false)
      } else if (event === 'tourney-rank-list-update') {
        const entries = params.playerEntriesList
        const playerEntries: PlayerEntry[] = []
        const selfUser = self.rootStore.AuthStore.userNickname
        let currentPlayerRank = 0

        entries.forEach((entry) => {
          if (!currentPlayerRank && selfUser === entry.userName) {
            currentPlayerRank = entry.rank
          }
          playerEntries.push({
            rank: entry.rank,
            walletAmount: entry.walletAmount,
            userName: entry.userName,
            bountyAmount: entry.bountyAmount,
            tableId: self.userTableMapping[entry.userName] || 0
          })
        })

        if (currentPlayerRank > params.remainingPlayers) {
          self.rank = `${currentPlayerRank}/${params.entrants}`
        } else {
          self.rank = `${currentPlayerRank}/${params.remainingPlayers}`
        }

        self.setData({
          playerEntriesList: playerEntries,
          remainingPlayers: params.remainingPlayers,
          entrants: params.entrants
        })

        self.updateNextPrize()
        self.setLoading(false)

      } else if (event === 'go-to-table') {

        if (params.table) {

          const previousTable = self.rootStore.PokerTables.openTables?.find((table: PokerTableType) => table.roomId === params.table.previousTableName)
          const alreadyOpenTable = self.rootStore.PokerTables.openTables?.find((table: PokerTableType) => table.roomId === params.table.roomId)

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
            Alert.alert(
              translate('tableTourneyMessages.tournamentStarting'),
              translate('tableTourneyMessages.couldNotStartTourney')
            )
          }
        }
      }
    } catch (error) {
      Logger.error(`TourneyDetailsV2::handleLobbyEvent - event: ${event}, params: ${JSON.stringify(params)}, error:`, error)
    }
  },

  getTourneyDetails: flow(function *() {
    Logger.info(`TourneyDetailsV2::getTourneyDetails - connectorConnected: ${self.connector?.connected}`)

    try {
      yield self.joinTourneyLobby()
      Logger.info(`TourneyDetailsV2::getTourneyDetails - getTourneyDetails: ${self.room?.getTourneyDetails}`)
      if (self.room?.getTourneyDetails) {
        return yield self.room.getTourneyDetails()
      }
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTourneyDetails - error:', error)
      self.setSuccess(false)
    }
  }),

  getRankList: flow(function *() {
    Logger.info(`TourneyDetailsV2::getRankList - connectorConnected: ${self.connector?.connected}`)
    try {
      self.setLoading(true)
      yield self.joinTourneyLobby()
      yield self.room?.getRankList?.()
    } catch (error) {
      Logger.error('TourneyDetailsV2::getRankList - error:', error)
    } finally {
      self.setLoading(false)
    }
  }),

  getTableList: flow(function *() {
    Logger.info(`TourneyDetailsV2::getTableList - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby()
      yield self.room?.getTableList?.()
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTableList - error:', error)
    }
  }),

  getPrizeList: flow(function *() {
    Logger.info(`TourneyDetailsV2::getPrizeList - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby()
      self.room?.getPrizeList?.()
    } catch (error) {
      Logger.error('TourneyDetailsV2::getPrizeList - error:', error)
    }
  }),

  getWinnerList: flow(function *() {
    Logger.info(`TourneyDetailsV2::getWinnerList - connectorConnected: ${self.connector?.connected}`)
    try {
      yield self.joinTourneyLobby()
      self.room?.getWinnerList?.()
    } catch (error) {
      Logger.error('TourneyDetailsV2::getWinnerList - error:', error)
    }
  }),

  setTourneyRegistration: flow(function *(action: REGISTER_ACTION, gameType?: GAME_ID, username?: string, ticketId?: number) {
    Logger.info(`TourneyDetailsV2::setTourneyRegistration - action: ${action}, gameType: ${gameType}, username: ${username}`)
    try {
      let method = TOURNEY_REG_TYPE.CASH
      if ((self.ticketAvailable && self.isEntryTicket) || ticketId) {
        method = TOURNEY_REG_TYPE.TICKETS
      }
      yield self.joinTourneyLobby()
      const toRegister = action === REGISTER_ACTION.REGISTER && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(self.tourneyStatus)
      const response = yield self.room.registerTourney(self.roomName, method, toRegister, self.tourneyStatus === TOURNEY_DETAILS_STATUS.LATE_REG, self.userBustOut, ticketId)
      yield self.getTourneyDetails()
      if (response?.success) {
        self.setRegStatus({regMessage: response.message})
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

  observeTable: (tableId?: string) => {
    Logger.info(`TourneyDetailsV2::observeTable - tableId: ${tableId}`)
    const tables = self.tableList
      .filter(table => tableId ? (table.roomId === tableId) : (table.playerCount > 0))
      .filter(table => table !== null)

    if (tables.length) {
      const table = tableId ? tables[0] : tables[Math.floor(Math.random() * tables.length)]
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
  },

  getTableMiniTourneyDetails: flow(function *() {
    Logger.info('TourneyDetailsV2::getTableMiniTourneyDetails')
    try {
      yield self.joinTourneyLobby()
      yield Promise.all([
        new Promise((resolve) => self.getTourneyDetails().then(resolve)),
        new Promise((resolve) => self.getRankList().then(resolve)),
        new Promise((resolve) => self.getTableList().then(resolve))
      ])
    } catch (error) {
      Logger.error('TourneyDetailsV2::getTableMiniTourneyDetails - error:', error)
    }

    const data = {
      //TODO: Ungroup tourneyDetails object in mini lobby
      tourneyDetails: self.tourneyDetails,
      prizeList: self.prizeList,
      winnerList: self.winnerList,
      playerEntriesList: self.playerEntriesList,
      tableList: self.tableList,
      isAddOnAvailable: self.isAddOnAvailable,
      gameLevel: self.gameLevel,
      clubbedPrizeList: self.clubbedPrizeList,
      stakeDetails: self.stakeDetails
    }

    const result = { data, success: true }
    Logger.info(`TourneyDetailsV2::getTableMiniTourneyDetails - result: ${JSON.stringify({result})}`)
    return result
  })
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

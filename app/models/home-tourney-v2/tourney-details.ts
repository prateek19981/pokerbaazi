import { flow, types } from 'mobx-state-tree'

import { Logger, RoomHandler, connectorConfig, roomManager } from '@services'

import { withEnvironment, withRootStore } from '../extensions'
import { GAME_ID, MAX_OPEN_TABLES, REGISTER_ACTION, TOURNEY_DETAILS_STATUS, TOURNEY_REG_TYPE } from '@constants'
import { RootNavigation } from '@utils'
import { Alert } from 'react-native'
import { translate } from '@translate'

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
  status: null,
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
  rebuyInCount: 0, // not set
  rebuyEndLevel: 0, // not set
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
  ticketAvailable: false, // not set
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
  userBustOut: false
}

const tourneyDetailsProps = {
  serverUrl: types.string,
  screenIds: types.array(types.string),
  roomName: types.string
}

const tourneyDetailsInstances = () => ({
  room: null,
  connector: null,
  uniquePlayerId: '',
  address: ''
})

const tourneyDetailsViews = (self) => ({
  get isVisible() {
    return !!self.regMessage
  }
})

const tourneyDetailsHooks = (self) => ({
  // afterAttach: () => {
  //   ErrorHandler.addBreadcrumb(`TourneyDetailsV2::afterAttach - touney name - ${self.tournamentName}`)
  //   self.initializeConnector()
  // },

  beforeDetach: () => {
    Logger.info('TourneyDetailsV2::beforeDetach', self.tournamentName)
    self.room?.detachEventHandler()
    roomManager?.deleteRoom(self.uniquePlayerId)
    self.connector?.leaveRoomRequest(self.roomName)
    // todo: disconnect connector if no other rooms joined
    self.connector = null
    self.room = null
    self.uniquePlayerId = null
  }
})

const tourneyDetailsActions = (self) => ({
  initializeConnector: flow(function *() {
    self.address = self.serverUrl.split(';')[0]
    Logger.info('TourneyDetailsV2:: initializeConnector - ', self.address)
    if (connectorConfig.TOURNAMENT_SFS_SERVER.address === self.address) {
      self.connector = yield self.rootStore.AuthStore.joinTourMainLobby()
    } else {
      self.connector = self.env.getSfsConnector(self.address)
      self.rootStore.setNgeLobbyConnector(self.connector, self.address)
      yield self.connector.makeConnectionToServer(self.rootStore.AuthStore.userNickname, yield self.rootStore.AuthStore.getFirebaseIdToken())
    }
    Logger.info('TourneyDetailsV2::initializeConnector - Tourney server connected', self.address)

    const roomId = self.roomName
    const { success } = yield self.connector.joinRoomRequest(roomId)
    Logger.info(`TourneyDetailsV2::initializeConnector - joined room success: ${success}`)
    if (success) {
      const uniquePlayerId = Date.now().toString()
      self.room = roomManager.createRoom(uniquePlayerId, roomId, new RoomHandler()).roomHandler
      self.uniquePlayerId = uniquePlayerId
      if (!self.room.roomData) {
        self.room.setRoomData(self.connector.sfs, self.connector.sfs.getRoomByName(roomId), self.address)
      }
      self.setSuccess(true)
      self.setConnected(true)
      self.room.attachEventHandler(self.handleLobbyEvent)
    }
  }),

  roomJoinRequest: flow(function *() {
    const roomId = self.roomName
    const { success } = yield self.connector.joinRoomRequest(roomId)
    Logger.info(`TourneyDetailsV2::initializeConnector - joined room success: ${success}`)
    if (success) {
      const uniquePlayerId = Date.now().toString()
      self.room = roomManager.createRoom(uniquePlayerId, roomId, new RoomHandler()).roomHandler
      self.uniquePlayerId = uniquePlayerId
      if (!self.room.roomData) {
        self.room.setRoomData(self.connector.sfs, self.connector.sfs.getRoomByName(roomId), self.address)
      }
      self.setSuccess(true)
      self.setConnected(true)
      self.room.attachEventHandler(self.handleLobbyEvent)
    }
  }),

  setData: (data: ObjectType) => {
    data && Object.keys(data).forEach(key => (self[key] = data[key]))
  },

  setRegStatus: (data: ObjectType) => {
    self.regMessage = data.regMessage
  },

  resetRegMessage: () => {
    self.regMessage = ''
  },

  setLoading: (value: boolean) => {
    self.isLoading !== value && (self.isLoading = value)
  },

  setSuccess: (value: boolean) => {
    self.success !== value && (self.success = value)
  },

  setConnected: (value: boolean) => {
    self.connected !== value && (self.connected = value)
  },

  setRankList: (data: Array<ObjectType>) => {
    self.playerEntriesList = data
  },

  setStakeDetails: (data: Array<ObjectType>) => {
    self.stakeDetails = data
  },

  handleLobbyEvent: (type: string, event: string, params: any) => {
    Logger.info(`TourneyDetailsV2::handleLobbyEvent - ${event} - ${JSON.stringify(params)}`)
    if (event === 'tourney-blind-structure') {
      self.setStakeDetails(params)
    } else if (event === 'tourney-details') {
      if (params.details.tourneyStatus === TOURNEY_DETAILS_STATUS.JOIN_MY_TABLE && self.userBustOut) {
        params.details.tourneyStatus = TOURNEY_DETAILS_STATUS.OBSERVE_TABLE
      }
      self.setData(params.details)
      self.tourneyDetails = {...self.tourneyDetails, ...params.details}
      self.setLoading(false)
    } else if (event === 'tourney-list-update') {
      const tourneyDetails = self.tourneyDetails
      if (params?.firstPrize > 0 && self.remainingPlayers > 0) {
        params?.prizeList.forEach(prize => {
          if (prize.rank <= self.remainingPlayers) params.nextPrize = prize.amount
        })
        tourneyDetails.firstPrize = params.firstPrize
        tourneyDetails.nextPrize = params.nextPrize
        tourneyDetails.paidPlayers = params.paidPlayers
      }
      if (params.smallestStake || params.largestStake) {
        tourneyDetails.smallestStake = params.smallestStake
        tourneyDetails.largestStake = params.largestStake
      }
      if (params.status) {
        tourneyDetails.status = params.status
      }
      self.setData({ tourneyDetails })
      self.setData(params)
    } else if (event === 'tourney-rank-list-update') {
      const entries = params.playerEntriesList
      const playerEntries: PlayerEntry[] = []
      const selfUser = self.rootStore.AuthStore.userNickname
      entries.forEach(entry => {
        if (selfUser === entry.userName) {
          if (entry.walletAmount < 1) self.userBustOut = true
          self.rank = entry.rank
          self.tourneyDetails.rank = entry.rank
        }
        playerEntries.push({
          rank: entry.rank,
          walletAmount: entry.walletAmount,
          userName: entry.userName,
          bountyAmount: entry.bountyAmount,
          tableId: self.userTableMapping[entry.userName] || 0
        })
      })
      self.setData({playerEntriesList: playerEntries, remainingPlayers: params.remainingPlayers, entrants: params.entrants})
    } else if (event === 'go-to-table') {
      if (params.table) {
        const toShiftTable = self.rootStore.PokerTables.openTables?.find(_table => _table.roomId === params.table.previousTableName)
        const alreadyOpenTable = self.rootStore.PokerTables.openTables?.find(_table => _table.roomId === params.table.roomId)
        if (toShiftTable && alreadyOpenTable) {
          RootNavigation.navigate('PokerTableMain', { openTableIds: [params.table], disableAnimation: false })
          toShiftTable?.setTableExiting(true)
          // Added setTimeout so that we navigate first and then exit the table
          setTimeout(() => {
            self.rootStore.PokerTables.exitTable(toShiftTable, true)
          }, 60)
        } else if (toShiftTable) {
          toShiftTable.tableShift(params.table)
        } else if (alreadyOpenTable) {
          RootNavigation.navigate('PokerTableMain', { openTableIds: [params.table], disableAnimation: false })
        } else if (self.rootStore.PokerTables.openTables?.length < MAX_OPEN_TABLES) {
          params.table.tourneyInfo = {
            tourneyId: self.tourneyId,
            serverUrl: self.serverUrl,
            tourneyName: self.tourneyName,
            lobbyName: self.roomName,
            screenId: `poker-table-${params.table.id}`
          }
          params.table.newGameEngine = true
          RootNavigation.navigate('PokerTableMain', { openTableIds: [params.table], disableAnimation: false })
        } else {
          Alert.alert(
            translate('tableTourneyMessages.tournamentStarting'),
            translate('tableTourneyMessages.couldNotStartTourney')
          )
        }

      }
    }
  },

  getTourneyDetails: flow(function *() {
    Logger.info('TourneyDetailsV2::getTourneyDetails', self.connected, self.connector?.connected)
    const roomObject = self.connector?.sfs?.getRoomByName(self.roomName)

    try {
      if (!self.connected || !self.connector?.connected) {
        yield self.initializeConnector()
      } else if (!roomObject?.containsUser(self.connector.sfs.mySelf)) {
        // When lobby is diconnected due to being idle, it reconnects but the room isn't joined
        // In this case, we send a joinRoomRequest again
        yield self.roomJoinRequest()
      }
      return yield self.room?.tourneyDetails?.()
    } catch (e) {
      self.setSuccess(false)
      Logger.error('TourneyDetailsV2::getTourneyDetails', e)
    }
  }),

  getRankList: flow(function *() {
    try {
      if (!self.connected || !self.connector?.connected) {
        yield self.initializeConnector()
      }
      self.room?.rankList?.()
    } catch (e) {
      Logger.error('TourneyDetailsV2::getRankList', e)
    }
  }),

  getTableList: flow(function *() {
    try {
      if (!self.connected || !self.connector?.connected) {
        yield self.initializeConnector()
      }
      self.room?.tableList?.()
    } catch (e) {
      Logger.error('TourneyDetailsV2::getTableList', e)
    }
  }),

  setTourneyRegistration: flow(function *(action: REGISTER_ACTION, gameType?: GAME_ID, username?: string) {
    try {
      let method = TOURNEY_REG_TYPE.CASH
      if (self.ticketAvailable && self.isEntryTicket) {
        method = TOURNEY_REG_TYPE.TICKET
      }
      if (!self.connected || !self.connector?.connected) {
        yield self.initializeConnector()
      }
      const toRegister = action === REGISTER_ACTION.REGISTER && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(self.tourneyStatus)
      const response = yield self.room.registerTourney(self.roomName, method, toRegister, self.tourneyStatus === TOURNEY_DETAILS_STATUS.LATE_REG, self.isReEntry)
      yield self.getTourneyDetails()
      if (response?.success) {
        self.setRegStatus({regMessage: response.message})
      }
      return response
    } catch (e) {
      Logger.error('TourneyDetailsV2::setTourneyRegistration', e)
    }
  }),

  joinMyTable: flow(function *() {
    try {
      if (!self.connected || !self.connector?.connected) {
        yield self.initializeConnector()
      }
      self.room.joinMyTable(self.roomName)
    } catch (e) {
      Logger.error('TourneyDetailsV2::joinMyTable', e)
    }
  }),

  observeTable: (tableId?: string) => {
    const tables = self.tableList
      .filter(table => tableId ? (table.tableId === tableId) : (table.playerCount > 0))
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
      Logger.info('TourneyDetailsV2::observeTable: Table not found - not supported')
    }
  },

  getTableMiniTourneyDetails: flow(function *() {

    Logger.info('TourneyDetailsV2::getTableMiniTourneyDetails:')

    if (!self.connected || !self.connector?.connected) {
      yield self.initializeConnector()
    }

    try {
      yield self.getTourneyDetails()
      self.getRankList()
      self.getTableList()
    } catch (err) {
      Logger.error(`TourneyDetailsV2::getTableMiniTourneyDetails: error - ${err}`, err)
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
    Logger.info('TourneyDetailsV2::getTableMiniTourneyDetails: result - ', JSON.stringify({result}))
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

import { flow, Instance, types } from 'mobx-state-tree'

import { Api, Logger } from '@services'
import { Environment } from '../environment'

import { withRootStore } from '../extensions'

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
  isRegistered: false,
  tourneyStartTime: null,
  tourneyEndTime: null,
  isUserRegistered: false,
  lateRegEndLevel: 0,
  rebuyInCount: 0,
  rebuyEndLevel: 0,
  addonAvailable: false,
  lateRegAvailable: false,
  remainingPlayers: 0,
  nextLevelIn: 0,
  tourneyStatus: null,
  tourneyName: '',
  addOnCount: 0,
  paidPlayers: 0,
  isAddOnAvailable: false,
  entrants: 0,
  isBounty: false,
  playersEliminated: 0,
  bountyCollected: 0,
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
  dealMakingEnabled: false,
  dealMakingContinue: false,
  dealDone: false,
  isFinalDay: false,
  isTourneyOnBreak: false,
  userBustOut: false,
  level: 1,
  isBonusChipsAllowed: false,
  isSng: false,
  tourneyDetails: {}
}

export const TourneyDetailsModel = types
  .model('TourneyDetails')
  .extend(withRootStore)
  .volatile(() => initialState)
  .volatile(() => ({ tourneyConnector: null }))
  .props({
    tourneyId: types.number,
    serverId: types.number,
    serverUrl: types.string,
    screenIds: types.array(types.string)
  })
  .views(self => ({
    get isVisible() {
      return !!self.regMessage
    },
    get bigBlind(): number {
      const currentLevel = self.level || 1
      const stake = self.stakeDetails?.find?.(item => item.level == currentLevel)
      return stake?.bigBlind || 1
    }
  }))
  .actions(self => ({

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
    }

  }))
  .actions(self => ({
    afterAttach: () => {
      self.tourneyConnector = Environment.getTourneyConnector(self.tourneyId, self.serverId, self.serverUrl)
    },

    beforeDetach: () => {
      if (self.tourneyConnector) {
        self.tourneyConnector.removeAllListeners()
        self.tourneyConnector.disconnect()
        self.tourneyConnector = null
      }
    },

    getTourneyDetails: flow(function *() {

      if (self.success) {
        return
      }

      self.isLoading = true
      const mainTourneyDetailsListener = async (_: string, event: string, data: ObjectType) => {
        if (event === 'tourney-main-tourney-details') {
          if (data.isOffline && data.tourneyStatus === 4) {
            const params = [
              { key: 'tournament_id', value: self.tourneyId }
            ]
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            const { msg } = await Api.getOfflineTournamentRegStatus(params)
            const showLateRegButton = msg?.rebuyAllowed || false
            if (!showLateRegButton) {
              data.tourneyStatus = 7
            }
          }
          self.setData(data)
          self.setLoading(false)
        } else if (event === 'tourney-stake-details') {
          self.setData(data)
        }
        self.setSuccess(true)
      }

      self.tourneyConnector?.on('connector', mainTourneyDetailsListener)

      try {
        yield self.tourneyConnector?.connect(self.rootStore.lobbyConnector)
        yield self.tourneyConnector?.getTourneyDetails(self.tourneyId)

      } catch (error) {
        Logger.error(`Get tourney details: ${error}, tourneyId: ${self.tourneyId}, serverId: ${self.serverId}`, error)
        self.isLoading = false
        self.success = false
      }

    }),

    setTourneyRegistration: flow(function *(action, gameType, userName, ticketId?: number) {

      const response = yield self.tourneyConnector?.setUserRegistrationStatus(action, self.tourneyId, gameType, userName)
      if (response?.success) {
        self.setRegStatus(response.data)
      }
      return response

    }),

    observeTable: flow(function *(tableId?: string, userName?: string) {
      const tables = self.tableList
        .filter(table => tableId ? (table.tableId === tableId) : (table.playerCount > 0))
        .filter(table => table !== null)

      if (tables.length) {
        const table = tableId ? tables[0] : tables[Math.floor(Math.random() * tables.length)]
        const tableInfo = yield self.tourneyConnector?.spectateTable(table.tableId, 2, userName)
        if (tableInfo?.success) {
          const { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId, maxPlayers } = tableInfo?.data || {}

          if (!maxPlayers) {
            Logger.log(`TourneyDetails::observeTable - Cannot Open Empty Table, maxPlayers:${maxPlayers} `)
          } else if (maxPlayers <= 8) {
            return { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId, numberOfSeats: maxPlayers }
          } else {
            Logger.log(`TourneyDetails::joinMyTable - Not Support Nine Player, maxPlayers:${maxPlayers} `)
          }
        }
      } else {
        Logger.log('TourneyDetails:: Table not found - not supported')
      }

      return null
    }),

    joinMyTable: flow(function *(gameType: number|string, userName: string) {
      const tableInfo = yield self.tourneyConnector?.reJoinTable(self.tourneyId, gameType, userName)
      if (tableInfo?.success) {
        const { id, roomId, serverId, lobbyId, serverUrl, gameId, maxPlayers } = tableInfo?.data || {}
        if (maxPlayers && maxPlayers <= 8) {
          return { id, roomId, serverId, tourneyId: self.tourneyId, gameType, lobbyId, serverUrl, gameId, numberOfSeats: maxPlayers }
        } else {
          Logger.log(`TourneyDetails::joinMyTable - Not Support Nine Player, maxPlayers:${maxPlayers} `)
        }
      }
      return null
    })

  }))

export type TTourneyDetailsType = Instance<typeof TourneyDetailsModel>

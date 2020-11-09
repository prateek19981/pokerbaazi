import { flow, Instance, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyConnector } from '@services'
import { Alert } from 'react-native'

const initialState = {
  isLoading: true,
  description: '',
  prizeAmount: 0,
  reEntries: 0,
  status: 0,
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
  tourneyStartTime: Date.now(),
  isUserRegistered: false,
  lateRegEndLevel: 0,
  rebuyInCount: 0,
  rebuyEndLevel: 0,
  addonAvailable: false,
  lateRegAvailable: false,
  nextLevelIn: 0,
  tourneyStatus: 0,
  tourneyName: '',
  paidPlayers: 0,
  nextLevel: '',
  entrants: 0,
  isBounty: false,
  playersEliminated: 0,
  bountyCollected: 0,
  regMessage: '',
  playerEntriesList: [],
  tableList: [],
  satelliteTourneyList: [],
  prizeList: [],
  stakeDetails: [],
  parentTourneyDetails: [],
  winnerList: [],
}

export const HomeTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .extend(withEnvironment)
  .volatile(self => initialState)
  .views(self => ({
    get isVisible() {
      return !!self.regMessage
    },
  }))
  .actions(self => ({
    setData: data => {
      data &&
        Object.keys(data).forEach(key => {
          self[key] = data[key]
        })

      self.isRegistered = self.isUserRegistered
      self.isLoading = false

    },
    setRegStatus: (data) => {
      self.isRegistered = data.isRegistered
      self.regMessage = data.regMessage
      self.isRegistrationDone = false
      self.tourneyStatus = self.tourneyStatus === 1 ? 2 : 0
    },

    setRegMessage: () => {
      self.regMessage = ''
    },
  }))
  .actions(self => {

    return {
      getTourneyDetails: flow(function*(tourneyId, serverId, gameType, serverUrl) {

        self.isLoading = true

        self.env.getTourneyConnector(tourneyId, serverId, serverUrl)

        // const stakeDetailsListener = (event, data) => {
        //   self.setData(data)
        // }

        const mainTourneyDetailsListener = (event, data) => {
          if (event === 'tourney-main-tourney-details-response' || event === 'tourney-auto-stake-details') {
            self.setData(data)
          }
        }

        // FIXME: Register 'tourney-auto-stake-details' as once not on.

        // self.env.tourneyConnector.on('tourney-auto-stake-details', stakeDetailsListener)
        self.env.tourneyConnector.on('connector', mainTourneyDetailsListener)

        yield self.env.tourneyConnector.connect()

        yield self.env.tourneyConnector.getDetails(tourneyId, gameType)

        return () => {
          self.env.tourneyConnector.removeAllListeners()
          self.env.tourneyConnector.disconnect()
          delete self.env.tourneyConnector
        }

      }),

      setTourneyRegistration: flow(function*(action, tourneyId, serverId, gameType, serverUrl) {

        self.env.getTourneyConnector(tourneyId, serverId, serverUrl)

        self.isRegistrationDone = true

        const response = yield self.env.tourneyConnector.setUserRegistrationStatus(action, tourneyId, gameType)

        self.setRegStatus(response)

      }),

      observeTable: flow(function*(tableId?: string) {

        const tables = self.tableList
          .filter(table => tableId ? (table.tableId === tableId) : (table.playerCount > 0))
          .filter(table => table !== null)

        if (tables.length) {

          const table = tables[Math.floor(Math.random() * tables.length)]
          const tableInfo = yield self.env.tourneyConnector.spectateTable(table.tableId, 2)
          // FIXME: Needs to be checked 'serverURL' from 'tableInfo'.
          const { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId, maxPlayers } = tableInfo || {}
          if (maxPlayers && maxPlayers <= 8) {
            return { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId }
          } else {
            console.warn('Current app does not support 9-player tables!')
          }
        } else {
          console.warn('Could not pick a non-empty random table!')
        }

        // FIXME: In the calling code show alert
        return null
      }),

      joinMyTable: flow(function*(tourneyId: number, gameType: number) {
        const tableInfo = yield self.env.tourneyConnector.reJoinTable(tourneyId, gameType)
        // FIXME: Needs to be checked 'serverURL' from 'tableInfo'.
        const { id, roomId, serverId, lobbyId, serverUrl, gameId, maxPlayers } = tableInfo || {}
        if (maxPlayers && maxPlayers <= 8) {
          return { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId }
        } else {
          console.warn('Current app does not support 9-player tables!')
        }
        return null
      }),

      clearData: () => {
        self.setData(initialState)
      },

    }
  })

export interface MainTourneyDetails extends Instance<typeof HomeTourneyDetailsModel> {}

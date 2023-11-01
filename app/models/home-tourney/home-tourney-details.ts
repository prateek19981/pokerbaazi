import { flow, Instance, types } from 'mobx-state-tree'

import { Api, ErrorHandler, Logger } from '@services'
import { translate } from '@translate'
import { TourneyType } from '@constants'

import { withEnvironment } from '../extensions/with-environment'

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
  tourneyCoinType: 1,
  success: true,
  dealMakingEnabled: false,
  dealMakingContinue: false,
  dealDone: false,
  isFinalDay: false,
  isTourneyOnBreak: false
}

export const HomeTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .extend(withEnvironment)
  .volatile(() => initialState)
  .volatile(() => ({
    showSatelliteNudge: true
  }))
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

    },
    setRegStatus: (data) => {
      self.regMessage = data.regMessage
      // self.tourneyStatus = data.tourneyStatus
    },

    setRegMessage: () => {
      self.regMessage = ''
    },

    setLoading: (value: boolean) => {
      self.isLoading !== value && (self.isLoading = value)
    },

    setShowStatusSatelliteNudge: (value: boolean) => {
      self.showSatelliteNudge = value
    },
  }))
  .actions(self => {

    return {
      getTourneyDetails: flow(function*(tourney:TourneyType) {

        const { tourneyId, serverId, serverUrl } = tourney

        self.isLoading = true

        self.env.getTourneyConnector(tourneyId, serverId, serverUrl)

        const mainTourneyDetailsListener = async (type, event, data) => {
          if (event === 'tourney-main-tourney-details') {
            if (data.isOffline && data.tourneyStatus === 4) {
              const params = [
                { key: 'tournament_id', value: tourneyId },
              ]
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
        }

        self.env.tourneyConnector.on('connector', mainTourneyDetailsListener)

        try {

          yield self.env.tourneyConnector.connect()
          yield self.env.tourneyConnector.getTourneyDetails(tourneyId)

        } catch (error) {
          ErrorHandler.log(`Get tourney details: ${error}, tourneyId: ${tourneyId}, serverId: ${serverId}`)
          self.isLoading = false
          self.success = false
        }

        return () => {
          self.env.tourneyConnector.removeAllListeners()
          self.env.tourneyConnector.disconnect()
          delete self.env.tourneyConnector
        }

      }),

      setTourneyRegistration: flow(function*(action, tourneyId, serverId, gameType, serverUrl, userName) {

        self.env.getTourneyConnector(tourneyId, serverId, serverUrl)

        const response = yield self.env.tourneyConnector.setUserRegistrationStatus(action, tourneyId, gameType, userName)
        if (response?.success) {
          self.setRegStatus(response.data)
        }
        return response

      }),

      observeTable: flow(function*(tableId?: string, userName?: string) {
        const tables = self.tableList
          .filter(table => tableId ? (table.tableId === tableId) : (table.playerCount > 0))
          .filter(table => table !== null)

        if (tables.length) {
          const table = tableId ? tables[0] : tables[Math.floor(Math.random() * tables.length)]
          const tableInfo = yield self.env.tourneyConnector.spectateTable(table.tableId, 2, userName)
          if (tableInfo?.success) {
            const { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId, maxPlayers } = tableInfo?.data || {}

            if (!maxPlayers) {
              Logger.warn(translate('tourney.canNotOpenEmptyTable'))
            } else if (maxPlayers <= 8) {
              return { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId, numberOfSeats: maxPlayers }
            } else {
              Logger.warn(translate('tourney.doesNotSupportNinePlayer'))
            }
          }
        } else {
          Logger.warn('tourney.nonEmptyTableNotFound')
        }

        return null
      }),

      joinMyTable: flow(function*(tourneyId: string, gameType: number|string, userName: string) {
        const tableInfo = yield self.env.tourneyConnector.reJoinTable(tourneyId, gameType, userName)
        if (tableInfo?.success) {
          const { id, roomId, serverId, lobbyId, serverUrl, gameId, maxPlayers } = tableInfo?.data || {}
          if (maxPlayers && maxPlayers <= 8) {
            return { id, roomId, serverId, tourneyId, gameType, lobbyId, serverUrl, gameId, numberOfSeats: maxPlayers, }
          } else {
            Logger.warn('Current app does not support 9-player tables!')
          }
        }
        return null
      }),

      clearData: () => {
        self.setData(initialState)
      },

    }
  })

export interface MainTourneyDetails extends Instance<typeof HomeTourneyDetailsModel> {}

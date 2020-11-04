import { flow, Instance, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyTableConnector } from '@services'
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
  regStartTime: '',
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

export const HomeTourneysDetailsModel = types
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
    let tourneyConnector: TourneyTableConnector
    return {

      // afterCreate: () => {
      //   // initialState = getSnapshot(self)
      // },

      subscribe: flow(function*(tournamentId, serverId, gameType, serverUrl) {
        self.isLoading = true

        tourneyConnector = self.env.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverUrl)

        const stakeDetailsListener = data => {
          self.setData(data)
        }

        const mainTourneyDetailsListener = data => {
          self.setData(data)
        }

        const unsubscribe = () => {
          tourneyConnector.removeListener('tournamentStakeDetails', stakeDetailsListener)
          tourneyConnector.removeListener('MainTourneyDetailsResponse', mainTourneyDetailsListener)
          self.env.lobbyConnector && self.env.lobbyConnector.removeTourneyConnector(tourneyConnector)
        }

        tourneyConnector.once('tournamentStakeDetails', stakeDetailsListener)
        tourneyConnector.on('MainTourneyDetailsResponse', mainTourneyDetailsListener)

        yield tourneyConnector.getSocket()
        const response = yield tourneyConnector.getDetails(tournamentId, serverId, gameType)
        self.setData(response)

        return unsubscribe
      }),

      setTourneyRegistration: flow(function*(action, tournamentId, serverId, gameType, serverUrl) {
        tourneyConnector = self.env.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverUrl)

        self.isRegistrationDone = true

        // const tourneyRegListener = data => {
        //   self.setRegStatus(data)
        // }

        // tourneyConnector.once('tourneyRegStatus', tourneyRegListener)
        const response = yield tourneyConnector.setUserRegistrationStatus(action, tournamentId, serverId, gameType)
        self.setRegStatus(response)

        // const unsubscribe = () => {
        //   tourneyConnector.removeListener('tourneyRegStatus', tourneyRegListener)
        // }

        // return unsubscribe
      }),

      observeTable: flow(function*(roomId?: string) {
        const tables = self.tableList.filter(table => roomId ? (table.tableId === roomId) : table.playerCount)
        const table = tables[Math.floor(Math.random() * tables.length)]
        if (table) {
          const response = yield tourneyConnector.spectateTable(table.tableId, 2)
          const { id, roomId, serverId, tournamentId, gameType, lobbyId, serverURL, gameId, maxPlayers } = response || {}
          if (maxPlayers && maxPlayers <= 8) {
            tourneyConnector.emit('observeTable', {
              id,
              roomId,
              serverId,
              tournamentId,
              gameType,
              lobbyId,
              serverURL,
              gameId,
            })
          } else {
            // TODO : Remove alert after the 8 table implementation at BE
            Alert.alert('Information', maxPlayers ? 'Unfortunately, current app doesn\'t support 9-player tables' : 'No Table found!')
          }
        } else {
          Alert.alert('Information', 'No Table found!')
        }
      }),

      joinMyTable: flow(function*(tournamentId: number, gameType: number) {
        const tableInfo = yield tourneyConnector.reJoinTable(tournamentId, gameType)
        const { id, roomId, serverId, lobbyId, serverURL, gameId, maxPlayers } = tableInfo || {}
        if (maxPlayers && maxPlayers <= 8) {
          tourneyConnector.emit('observeTable', {
            id,
            roomId,
            serverId,
            tournamentId,
            gameType,
            lobbyId,
            serverURL,
            gameId,
          })
        } else {
          // TODO : Remove alert after the 8 table implementation at BE
          Alert.alert('Information', maxPlayers ? 'Unfortunately, current app doesn\'t support 9-player tables' : 'No Table found!')
        }
      }),

      clearData: () => {
        self.setData(initialState)
      },

      getTourneyConnector: (tournamentId, serverId, serverUrl) => {
        return self.env.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverUrl)
      }
    }
  })

export interface MainTourneyDetails extends Instance<typeof HomeTourneysDetailsModel> {}

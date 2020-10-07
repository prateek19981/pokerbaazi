import { flow, Instance, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyConnector } from '@services'
import { getGameVariant } from '../../utils/game'
import { Alert } from 'react-native'
// import { Tourneys } from '../tourneys'

const initialState = {
  isLoading: false,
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
  tourneyStartTime: '',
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
}
export const ParentTourneyModel = types.model('ParentTourney').props({
  tourneyPlayerCount: types.number,
  tourneyWinAmount: types.number,
  tourneyStatus: types.number,
  buyIn: types.number,
  entryFee: types.number,
  tourneyName: types.string,
  tourneyStartTime: types.number,
  serverURL: types.string,
  serverId: types.string,
  tourneyId: types.number,
})

export const TourneyPlayerEntryModel = types.model('TourneyPlayerEntry').props({
  rank: types.maybeNull(types.number),
  userName: types.maybeNull(types.string),
  walletAmount: types.maybeNull(types.number),
  bountyAmount: types.maybeNull(types.number),
})

export const TourneyPrizeModel = types.model('MainTourneyDetails').props({
  label: types.number,
  value: types.string,
  visible: types.boolean,
})

export const StakeDetailsModel = types.model('StakeDetails').props({
  level: types.number,
  levelPeriod: types.number,
  smallBlind: types.number,
  bigBlind: types.number,
  ante: types.number,
})

export const TourneyTableModel = types.model('TourneyTable').props({
  playerCount: types.number,
  status: types.number,
  maxStake: types.number,
  minStake: types.number,
  tournamentId: types.number,
  tableId: types.number,
  tableName: types.string,
})

export const WinnerListModel = types.model('WinnerList').props({
  rank: types.number,
  playerName: types.maybe(types.string),
  winAmount: types.string,
})

export const HomeTourneysDetailsModel = types
  .model('MainTourneyDetails')
  .extend(withEnvironment)
  .props({
    playerEntriesList: types.optional(types.array(TourneyPlayerEntryModel), []),
    tableList: types.optional(types.array(TourneyTableModel), []),
    satelliteTourneyList: types.optional(types.array(ParentTourneyModel), []),
    prizeList: types.optional(types.array(TourneyPrizeModel), []),
    stakeDetails: types.optional(types.array(StakeDetailsModel), []),
    parentTourneyDetails: types.optional(types.array(ParentTourneyModel), []),
    winnerList: types.optional(types.maybeNull(types.array(WinnerListModel)), []),
  })
  .volatile(self => initialState)
  .actions(self => ({
    setData: data => {
      data &&
        Object.keys(data).forEach(key => {
          self[key] = data[key]
        })

      if (self.isUserRegistered && self.tourneyStatus === 3) self.tourneyStatus = 10
      else if (self.isUserRegistered && self.tourneyStatus === 8) self.tourneyStatus = 11
      else if (self.isUserRegistered && self.tourneyStatus === 1) self.tourneyStatus = 12
      if ([10, 11, 12].includes(self.tourneyStatus)) self.isRegistered = true
      self.isLoading = false
    },
  }))
  .actions(self => {
    let tourneyConnector: TourneyConnector

    const setRegStatus = data => {
      self.isRegistered = data.isRegistered
      self.isRegistrationDone = false
      self.tourneyStatus = self.tourneyStatus === 1 ? 12 : self.tourneyStatus === 8 ? 11 : 1
    }

    const afterCreate = () => {
      // initialState = getSnapshot(self)
    }
    const subscribe = flow(function*(tournamentId, serverId, gameType, serverUrl) {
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
      tourneyConnector.once('MainTourneyDetailsResponse', mainTourneyDetailsListener)
      yield tourneyConnector.getSocket()
      yield tourneyConnector.getDetails(tournamentId, serverId, gameType)

      return unsubscribe
    })

    const setTourneyRegistration = (action, tournamentId, serverId, gameType, serverUrl) => {
      tourneyConnector = self.env.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverUrl)

      self.isRegistrationDone = true

      const tourneyRegListener = data => {
        self.setRegStatus(data)
      }

      tourneyConnector.once('tourneyRegStatus', tourneyRegListener)
      tourneyConnector.setUserRegistrationStatus(action, tournamentId, serverId, gameType)

      const unsubscribe = () => {
        tourneyConnector.removeListener('tourneyRegStatus', tourneyRegListener)
      }

      return unsubscribe
    }

    const observeTable = flow(function*() {
      const tables = self.tableList.filter(table => table.playerCount)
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
          Alert.alert('No Table found!')
        }
      }
    })

    const clearData = () => {
      self.setData(initialState)
    }
    const getTourneyConnector = (tournamentId, serverId, serverUrl) => {
      return self.env.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverUrl)
    }
    return {
      setRegStatus,
      afterCreate,
      clearData,
      subscribe,
      observeTable,
      setTourneyRegistration,
      getTourneyConnector,
    }
  })

export interface MainTourneyDetails extends Instance<typeof HomeTourneysDetailsModel> {}

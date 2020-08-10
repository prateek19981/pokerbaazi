import { getParent, Instance, types } from 'mobx-state-tree'
import { Tourneys } from '../tourneys'
import { TourneyPlayerEntryModel } from './player-entry'
import { TourneyPrizeModel } from './prize'
import { TourneyTableModel } from './table'
import { StakeDetailsModel } from './stake-details'
import { WinnerListModel } from './winner-list'

export const defaultMainTourneyDetailsModelValues = {
  isLoading: true,
  playerEntriesList: [],
  tableList: [],
  prizeList: [],
  stakeDetails: [],
  description: '',
  prizeAmount: 0,
  reEntries: 0,
  status: 0,
  buyIn: 0,
  startingStake: 0,
  averageStake: 0,
  breakIn: 0,
  currentLevel: '',
  addOns: 0,
  lateRegEndTime: 0,
  rebuyInCount: 0,
  isRegistered: false,
  tournamentWinnerList: null,
  regStartTime: '',
  regButtonType: 1,
  satelliteCount: 0,
  tourneyStartTime: '',
}

export const MainTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .props({
    isLoading: types.boolean,
    playerEntriesList: types.optional(types.array(TourneyPlayerEntryModel), []),
    tableList: types.optional(types.array(TourneyTableModel), []),
    satelliteTableList: types.optional(types.array(TourneyTableModel), []),
    prizeList: types.optional(types.array(TourneyPrizeModel), []),
    stakeDetails: types.optional(types.array(StakeDetailsModel), []),
    description: types.string,
    prizeAmount: types.number,
    reEntries: types.number,
    status: types.number,
    buyIn: types.number,
    startingStake: types.number,
    averageStake: types.number,
    breakIn: types.number,
    currentLevel: types.string,
    addOns: types.number,
    lateRegEndTime: types.number,
    rebuyInCount: types.number,
    regStartTime: types.string,
    regButtonType: types.number,
    satelliteCount: types.number,
    isRegistered: types.boolean,
    winnerList: types.maybeNull(types.array(WinnerListModel)),
    tourneyStartTime: types.string,
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<Tourneys>(self).lobbyConnector
    },

    get satelliteTablesList() {
      return self.tableList.filter(ele => {
        return ele.status === 1
      })
    },
  }))
  .actions(self => ({
    setData(data) {
      Object.keys(data).forEach(key => (self[key] = data[key]))
      self.isLoading = false
    },
    setRegStatus(data) {
      self.isRegistered = data.isRegistered
    },
  }))
  .actions(self => ({
    getMainTourneyDetails(tournamentId, serverId, gameType, serverURL) {
      const tourneyConnector = self.lobbyConnector.getTourneyConnector(
        tournamentId,
        serverId,
        serverURL,
      )
      const stakeDetailsListener = stakeDetails => {
        self.setData({ stakeDetails })
        tourneyConnector.removeListener('tournamentStakeDetails', stakeDetailsListener)
      }

      const MainTourneyDetailsListener = data => {
        self.setData(data)
        tourneyConnector.removeListener('MainTourneyDetailsResponse', MainTourneyDetailsListener)
      }

      try {
        self.isLoading = true
        tourneyConnector.on('tournamentStakeDetails', stakeDetailsListener)
        tourneyConnector.on('MainTourneyDetailsResponse', MainTourneyDetailsListener)
        tourneyConnector.getDetails(tournamentId, serverId, gameType)
      } catch (err) {
        console.error('Error at getMainTourneyDetails: ', err)
        self.isLoading = false
        tourneyConnector.removeListener('MainTourneyDetailsResponse', stakeDetailsListener)
        tourneyConnector.removeListener('tournamentStakeDetails', MainTourneyDetailsListener)
      }
    },

    setTourneyRegistration(action, tournamentId, serverId, gameType, serverURL) {
      const tourneyConnector = self.lobbyConnector.getTourneyConnector(
        tournamentId,
        serverId,
        serverURL,
      )

      const tourneyRegListener = data => {
        self.setRegStatus(data)
        tourneyConnector.removeListener('tourneyRegStatus', tourneyRegListener)
      }

      try {
        tourneyConnector.on('tourneyRegStatus', tourneyRegListener)
        tourneyConnector.setUserRegistrationStatus(action, tournamentId, serverId, gameType)
      } catch (err) {
        console.error('Error at setTourneyRegistration: ', err)
        tourneyConnector.removeListener('tourneyRegStatus', tourneyRegListener)
      }
    },
  }))

export interface MainTourneyDetails extends Instance<typeof MainTourneyDetailsModel> {}

import { getParent, Instance, types } from 'mobx-state-tree'
import { Tourneys } from '../tourneys'
import { TourneyPlayerEntryModel } from './player-entry'
import { TourneyPrizeModel } from './prize'
import { TourneyTableModel } from './table'
import { StakeDetailsModel } from './stake-details'

export const defaultTourneyDetailsModelValues = {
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
}

export const TourneyDetailsModel = types
  .model('TourneyDetails')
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
    isRegistered: types.boolean,
    regButtonType: types.number,
    satelliteCount: types.number,
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<Tourneys>(self).lobbyConnector
    },
    get satelliteTableList() {
      let count = 0
      const satelliteList = self.tableList.filter(ele => {
        if (ele.status === 1) {
          count++
          return true
        }
        return false
      })
      self.satelliteCount = count
      return satelliteList
    },
  }))
  .actions(self => ({
    setData(data) {
      Object.keys(data).forEach(key => (self[key] = data[key]))
      console.tron.log('setData', self)
      self.isLoading = false
    },
    setRegStatus(data) {
      self.isRegistered = data.isRegistered
    },
  }))
  .actions(self => ({
    getTourneyDetails(tournamentId, serverId, gameType, serverURL) {
      const tourneyConnector = self.lobbyConnector.getTourneyConnector(
        tournamentId,
        serverId,
        serverURL,
      )
      const stakeDetailsListener = stakeDetails => {
        self.setData({ stakeDetails })
        tourneyConnector.removeListener('tournamentStakeDetails', stakeDetailsListener)
      }

      const tourneyDetailsListener = data => {
        self.setData(data)
        tourneyConnector.removeListener('tourneyDetailsResponse', tourneyDetailsListener)
      }

      try {
        self.isLoading = true
        tourneyConnector.on('tournamentStakeDetails', stakeDetailsListener)
        tourneyConnector.on('tourneyDetailsResponse', tourneyDetailsListener)
        tourneyConnector.getDetails(tournamentId, serverId, gameType)
      } catch (err) {
        console.log('Error at getTourneyDetails: ', err)
        self.isLoading = false
        tourneyConnector.removeListener('tourneyDetailsResponse', stakeDetailsListener)
        tourneyConnector.removeListener('tournamentStakeDetails', tourneyDetailsListener)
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
        console.log('Error at setTourneyRegistration: ', err)
        tourneyConnector.removeListener('tourneyRegStatus', tourneyRegListener)
      }
    },
  }))

export interface TourneyDetails extends Instance<typeof TourneyDetailsModel> {}

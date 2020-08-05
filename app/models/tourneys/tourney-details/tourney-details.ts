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
  reEntries: '',
  status: '',
  buyIn: 0,
  startingStake: 0,
  averageStake: 0,
  breakIn: '',
  currentLevel: '',
  addOns: '',
  lateRegEndTime: 0,
  rebuyInCount: 0,
}

export const TourneyDetailsModel = types
  .model('TourneyDetails')
  .props({
    isLoading: types.boolean,
    playerEntriesList: types.optional(types.array(TourneyPlayerEntryModel), []),
    tableList: types.optional(types.array(TourneyTableModel), []),
    prizeList: types.optional(types.array(TourneyPrizeModel), []),
    stakeDetails: types.optional(types.array(StakeDetailsModel), []),
    description: types.string,
    prizeAmount: types.number,
    reEntries: types.string,
    status: types.string,
    buyIn: types.number,
    startingStake: types.number,
    averageStake: types.number,
    breakIn: types.string,
    currentLevel: types.string,
    addOns: types.string,
    lateRegEndTime: types.number,
    rebuyInCount: types.number,
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<Tourneys>(self).lobbyConnector
    },
  }))
  .actions(self => ({
    setData(data) {
      Object.keys(data).forEach(key => (self[key] = data[key]))
      self.isLoading = false
    },
  }))
  .actions(self => ({
    getTourneyDetails(roomId, tournamentId, serverId, gameType, lobbyId) {
      const tourneyConnector = self.lobbyConnector.createTourneyConnector(
        roomId,
        tournamentId,
        serverId,
        lobbyId,
      )
      try {
        self.isLoading = true
        tourneyConnector.on('tournamentStakeDetails', stakeDetails => {
          self.setData({ stakeDetails })
          tourneyConnector.removeListener('tournamentStakeDetails')
        })
        tourneyConnector.on('tourneyDetailsResponse', data => {
          self.setData(data)
          tourneyConnector.removeListener('tourneyDetailsResponse')
        })
        tourneyConnector.getDetails(roomId, tournamentId, serverId, gameType, lobbyId)
      } catch (error) {
        console.log('Error at getTourneyDetails: ', error)
        self.isLoading = false
        tourneyConnector.removeListener('tourneyDetailsResponse')
        tourneyConnector.removeListener('tournamentStakeDetails')
      }
    },
  }))

export interface TourneyDetails extends Instance<typeof TourneyDetailsModel> {}

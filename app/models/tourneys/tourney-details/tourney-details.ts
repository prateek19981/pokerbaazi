import { flow, getParent, Instance, types } from 'mobx-state-tree'
import { Tourneys } from '../tourneys'
import { TourneyPlayerEntryModel } from './player-entry'
import { TourneyPrizeModel } from './prize'
import { TourneyTableModel } from './table'
import { StakeDetailsModel } from './stake-details'
import { WinnerListModel } from './winner-list'
import { ParentTourneyModel } from './parent-tourney'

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
  lateRegEndTime: 0,
  isRegistered: false,
  winnerList: null,
  regStartTime: '',
  regButtonType: 1,
  satelliteTourneyCount: 0,
  tourneyStartTime: '',
  isUserRegistered: false,
  satelliteTourneyList: [],
  parentTourneyDetails: [],
  lateRegEndLevel: 0,
  rebuyInCount: 0,
  rebuyEndLevel: 0,
  addonAvailable: false,
  lateRegAvailable: false,
  nextLevelIn: 0,
  tourneyStatus: 0,
}

export const MainTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .props({
    isLoading: types.boolean,
    playerEntriesList: types.optional(types.array(TourneyPlayerEntryModel), []),
    tableList: types.optional(types.array(TourneyTableModel), []),
    satelliteTourneyList: types.optional(types.array(ParentTourneyModel), []),
    prizeList: types.optional(types.array(TourneyPrizeModel), []),
    stakeDetails: types.optional(types.array(StakeDetailsModel), []),
    parentTourneyDetails: types.optional(types.array(ParentTourneyModel), []),
    winnerList: types.maybeNull(types.array(WinnerListModel)),
    description: types.string,
    prizeAmount: types.number,
    reEntries: types.number,
    status: types.number,
    buyIn: types.number,
    startingStake: types.number,
    averageStake: types.number,
    breakIn: types.number,
    currentLevel: types.string,
    lateRegEndTime: types.number,
    regStartTime: types.string,
    regButtonType: types.number,
    satelliteTourneyCount: types.number,
    isRegistered: types.boolean,
    tourneyStartTime: types.string,
    isUserRegistered: types.boolean,
    lateRegEndLevel: types.number,
    rebuyInCount: types.number,
    rebuyEndLevel: types.number,
    addonAvailable: types.boolean,
    lateRegAvailable: types.boolean,
    nextLevelIn: types.number,
    tourneyStatus: types.number,
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<Tourneys>(self).lobbyConnector
    },
  }))

  .actions(self => ({
    setData(data) {
      try {
        data &&
          Object.keys(data).forEach(key => {
            self[key] = data[key]
          })
      } catch (e) {
        console.log('Error: ', data, e)
      }
      self.isLoading = false
    },
    setRegStatus(data) {
      self.isRegistered = data.isRegistered
    },
  }))
  .actions(self => ({
    subscribe: flow(function*(tournamentId, serverId, gameType, serverURL) {
      const tourneyConnector = self.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverURL)
      const stakeDetailsListener = data => {
        self.setData(data)
      }

      const mainTourneyDetailsListener = data => {
        self.setData(data)
      }

      const unsubscribe = () => {
        tourneyConnector.removeListener('tournamentStakeDetails', stakeDetailsListener)
        tourneyConnector.removeListener('MainTourneyDetailsResponse', mainTourneyDetailsListener)
        self.lobbyConnector && self.lobbyConnector.removeTourneyConnector(tourneyConnector)
      }

      try {
        self.isLoading = true
        tourneyConnector.on('tournamentStakeDetails', stakeDetailsListener)
        tourneyConnector.on('MainTourneyDetailsResponse', mainTourneyDetailsListener)
        yield tourneyConnector.getSocket()
        tourneyConnector.getDetails(tournamentId, serverId, gameType)
      } catch (err) {
        console.error('Error at getMainTourneyDetails: ', err)
        self.isLoading = false
        unsubscribe()
      }

      return unsubscribe
    }),

    setTourneyRegistration(action, tournamentId, serverId, gameType, serverURL) {
      const tourneyConnector = self.lobbyConnector.getTourneyConnector(tournamentId, serverId, serverURL)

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

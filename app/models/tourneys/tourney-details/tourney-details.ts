import { flow, getParent, Instance, types } from 'mobx-state-tree'
import { Tourneys } from '../tourneys'
import { TourneyPlayerEntryModel } from './player-entry'
import { TourneyPrizeModel } from './prize'
import { TourneyTableModel } from './table'
import { StakeDetailsModel } from './stake-details'
import { WinnerListModel } from './winner-list'
import { ParentTourneyModel } from './parent-tourney'

export const MainTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .props({
    isLoading: false,
    playerEntriesList: types.optional(types.array(TourneyPlayerEntryModel), []),
    tableList: types.optional(types.array(TourneyTableModel), []),
    satelliteTourneyList: types.optional(types.array(ParentTourneyModel), []),
    prizeList: types.optional(types.array(TourneyPrizeModel), []),
    stakeDetails: types.optional(types.array(StakeDetailsModel), []),
    parentTourneyDetails: types.optional(types.array(ParentTourneyModel), []),
    winnerList: types.optional(types.maybeNull(types.array(WinnerListModel)), []),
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
    currentLevel: '',
    lateRegEndTime: 0,
    regStartTime: '',
    regButtonType: 0,
    satelliteTourneyCount: 0,
    isRegistered: false,
    tourneyStartTime: '',
    isUserRegistered: false,
    lateRegEndLevel: 0,
    rebuyInCount: types.optional(types.maybeNull(types.number), 0),
    rebuyEndLevel: types.optional(types.maybeNull(types.number), 0),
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
        if (self.isUserRegistered && self.tourneyStatus === 3) self.tourneyStatus = 10
        else if (self.isUserRegistered && self.tourneyStatus === 8) self.tourneyStatus = 11
        else if (self.isUserRegistered && self.tourneyStatus === 1) self.tourneyStatus = 12
      } catch (e) {
        console.error('Error: ', data, e)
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
        yield tourneyConnector.getDetails(tournamentId, serverId, gameType)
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

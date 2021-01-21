import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'

const StatsPercentage = types.model('', {
  cbet: types.number,
  checkRaise: types.number,
  foldToCbet: types.number,
  foldToThreeBet: types.number,
  pfr: types.number,
  steal: types.number,
  threeBet: types.number,
  vpip: types.number,
  wsd: types.number,
  wtsd: types.number
})

const myCareerStore = types
  .model('myCareerStore', {
    cashPercentage: StatsPercentage,
    tournamentPercentage: StatsPercentage,
    snackbars: types.map(SnackbarModel)
  })
  .volatile(() => ({
    isStatsLoading: {}
  }))
  .actions((self) => {
    const getMyCareerStats = flow(function* (screenId: string, gameType: string, userId: number) {
      const payload = { gameType, userId }
      try {
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: true }
        const { kind, msg } = yield Api.getMyCareerStats(payload)
        if (gameType === 'tournament') {
          self.tournamentPercentage = msg.percentValue
        }
        if (gameType === 'cash') {
          self.cashPercentage = msg.percentValue
        }
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
      } catch (error) {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getMyCarrerStatsFailed' })
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
      }
    })

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      removeRequest,
      getMyCareerStats
    }
  })

export default myCareerStore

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
    isStatsLoading: false
  }))
  .actions((self) => {
    const getMyCareerStats = flow(function* (screenId: string) {
      try {
        self.isStatsLoading = true
        const { kind, msg } = yield Api.getMyCareerStats()
        // TODO: assign ratios according to game once its available from server
        self.cashPercentage = msg.percentValue
        self.tournamentPercentage = msg.percentValue
        self.isStatsLoading = false
      } catch (error) {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getMyCarrerStatsFailed' })
        self.isStatsLoading = false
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

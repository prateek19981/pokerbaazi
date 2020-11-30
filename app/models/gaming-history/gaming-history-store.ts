import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
const GamingHistorySummaryStore = types.model('GamingHistorySummaryStore', {
  gameType: types.string,
  name: types.string,
  date: types.string,
  time: types.string,
  buyIn: types.string,
  winLoss: types.string,
  isWin: types.boolean,
})

const GamingHistoryStore = types
  .model('GamingHistoryStore', {
    summary: types.array(GamingHistorySummaryStore),
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {

    const updateGamingHistorySummaryStore = (data) => {
      self.summary = data
    }

    const getGamingHistorySummary = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getGamingHistorySummary()
        const { msg = {} } = data
        updateGamingHistorySummaryStore(msg)
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getGamingHistorySummaryFailed',
        })
        // console.log('account-api-invokes.getGamingHistorySummary.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { getGamingHistorySummary, clearRequests, removeRequest }
  })

export default GamingHistoryStore

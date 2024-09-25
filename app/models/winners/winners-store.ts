import { flow, types } from 'mobx-state-tree'
import { Api, WinnersResponse } from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'

const winnersActions = (self) => ({

  fetchWinners: flow(function *(increaseOffset = false) {
    try {
      if (!increaseOffset || self.totalRecords > self.winnersList.length) {

        self.currentOffset = increaseOffset ? self.currentOffset + 1 : 0

        const response = yield Api.getWinners({ offset: self.currentOffset, limit: 20 })
        const msg: WinnersResponse = response.msg
        const { winnersListData = [], totalRecords = 0 } = msg || {}
        self.totalRecords = totalRecords
        if (increaseOffset) {
          self.winnersList = [...self.winnersList, ...winnersListData]
        } else {
          self.winnersList = winnersListData
        }
      }
    } catch (error) {
      console.log(error)
      self.rootStore.onApiError({ error, defaultError: 'winnerListFailed', sentryLogText: 'getWinners' })
    }
  }),

  fetchMoneyMakersList: flow(function *() {
    try {
      const { msg } = yield Api.getWinners({ tournament_promotion_type: '1' })
      return msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'moneyMakerListFailed', sentryLogText: 'getWinners' })
    }
  })
})
export const WinnersModel = types
  .model('Winners')
  .extend(withRootStore)
  .actions(winnersActions)
  .volatile(() => ({
    winnersList: [],
    totalRecords: 0,
    currentOffset: 0
  }))

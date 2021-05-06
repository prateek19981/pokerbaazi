import { types, flow } from 'mobx-state-tree'

import Achievement from './my-rewards/achievement'
import Bonus from './my-rewards/bonus'
import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Sentry } from '@services'

const MyRewardStore = types
  .model('MyRewardStore', {
    achievement: Achievement,
    bonus: Bonus,
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {

    const updateMyRewards = (data) => {
      self.achievement = data.achievement
      self.bonus = data.bonus
    }

    const getMyRewards = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getMyRewards()
        self.isLoading = false
        updateMyRewards(data.msg)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.updateMyRewardsFailed' }
        self.isLoading = false
        Sentry.log(`Get my rewards error: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
        // console.log('account-api-invokes.updateMyRewards.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { updateMyRewards, getMyRewards, clearRequests, removeRequest }
  })

export default MyRewardStore

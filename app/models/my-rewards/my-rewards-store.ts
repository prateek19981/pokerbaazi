import { types, flow } from 'mobx-state-tree'

import Achievement from './my-rewards/achievement'
import Bonus from './my-rewards/bonus'
import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const MyRewardStore = types
  .model('MyRewardStore', {
    achievement: Achievement,
    bonus: Bonus,
  }).extend(withRootStore)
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
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getMyRewards()
        self.isLoading = false
        updateMyRewards(data.msg)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.updateMyRewardsFailed' }
        self.isLoading = false
        Sentry.log(`Get my rewards error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        // console.log('account-api-invokes.updateMyRewards.failed')
      }
    })

    return { updateMyRewards, getMyRewards }
  })

export default MyRewardStore

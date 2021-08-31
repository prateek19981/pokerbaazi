import { types, flow } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Sentry, Api } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

export const BaaziRewardsModel = types
  .model('BaaziRewards').extend(withRootStore)
  .volatile(() => ({
    allTickets: [],
    rewardPoints: '',
    isLoading: false,
  }))
  .actions((self) => ({
    getBaaziRewards: flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const data = yield Api.getBaaziRewards()
        self.isLoading = false
        if (data.msg) {
          self.allTickets = data.msg.allTickets
          self.rewardPoints = data.msg.rewardPoints
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getBaaziRewardsFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getBaaziRewardsFailed' })
        Sentry.log(`Get baazi rewards failed: ${error}`)
      }
    })
  }))

export type BaaziRewardsStoreType = typeof BaaziRewardsModel.Type;

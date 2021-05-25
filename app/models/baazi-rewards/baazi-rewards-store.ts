import { types, flow } from 'mobx-state-tree'

import AllTickets from './baazi-rewards/all-tickets'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { Sentry } from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'

const BaaziRewardsStore = types
  .model('BaaziRewardsStore', {
    allTickets: types.array(AllTickets),
    rewardPoints: types.string,
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const updateBaaziRewards = (data) => {
      self.allTickets = data.allTickets
      self.rewardPoints = data.rewardPoints
    }

    const getBaaziRewards = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getBaaziRewards()
        self.isLoading = false
        if (data.msg) {
          updateBaaziRewards(data.msg)
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getBaaziRewardsFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getBaaziRewardsFailed' })
        Sentry.log(`Get baazi rewards failed: ${error}`)
        // console.log('account-api-invokes.getBaaziRewards.failed')
      }
    })

    return { updateBaaziRewards, getBaaziRewards }
  })

export default BaaziRewardsStore

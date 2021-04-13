import { types, flow } from 'mobx-state-tree'

import AllTickets from './baazi-rewards/all-tickets'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Sentry } from '@services'

const BaaziRewardsStore = types
  .model('BaaziRewardsStore', {
    allTickets: types.array(AllTickets),
    rewardPoints: types.string,
    snackbars: types.map(SnackbarModel),
  })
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
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getBaaziRewards()
        self.isLoading = false
        if (data.msg) {
          updateBaaziRewards(data.msg)
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getBaaziRewardsFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getBaaziRewardsFailed' })
        Sentry.log(`accountApi.getBaaziRewardsFailed: ${JSON.stringify({ error })}`)
        // console.log('account-api-invokes.getBaaziRewards.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { updateBaaziRewards, getBaaziRewards, clearRequests, removeRequest }
  })

export default BaaziRewardsStore

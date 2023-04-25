import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api'
import { defaultWinnerData } from './winners-data'
import { withRootStore } from '../../models/extensions/with-root-store'

const CACHE_MAX_AGE = 20 * 60 * 1000

const winnersActions = (self) => ({

  setBasicUserDetailLoading: (value) => {
    self.isBasicUserDetailLoading = value
  },

  fetchWinners: flow(function* (increaseOffset = false) {
    try {
      if (!increaseOffset || self.totalRecords > self.winnersList.length) {

        self.currentOffset = increaseOffset ? self.currentOffset + 1 : 0

        const { msg } = yield Api.getWinners({ offset: self.currentOffset, limit: 20 })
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
      self.rootStore.showApiError({ error, defaultError: 'winnerListFailed', sentryLogText: 'getWinners' })
    }
  }),

  fetchWinnerDetails: flow(function* (winnerIds: number[], infoParams: string[], noToaster = false) {
    self.isUserDetailLoading = true

    const winnerIdsParam = winnerIds.filter((winnerId) => {
      let dataRequired = false
      infoParams.forEach((infoParam) => {
        const lastUpdated = self.winnersData?.[winnerId]?.lastUpdated?.[infoParam] || 0
        dataRequired = dataRequired || Date.now() - lastUpdated > CACHE_MAX_AGE
      })
      return dataRequired
    })

    const params: any[] = [{ key: 'winner_id', value: winnerIdsParam }]

    if (winnerIdsParam.length) {
      if (infoParams?.length) params.push({ key: 'info_params', value: infoParams })
      try {
        const { msg } = yield Api.getWinnersData(params)
        const winnerUsersData = msg.winnerUsersData
        if (winnerUsersData) {
          Object.keys(winnerUsersData).forEach((userId) => {
            if (self.winnersData[userId]) {
              self.winnersData = { ...self.winnersData, [userId]: { ...self.winnersData[userId], ...winnerUsersData[userId] } }
            } else {
              self.winnersData = { ...self.winnersData, [userId]: { ...defaultWinnerData, ...winnerUsersData[userId] } }
            }
          })
        } else if (!noToaster) {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.winnerDataFailed',
          })
        }
      } catch (error) {
        self.isUserDetailLoading = false
        self.isUserDetailLoading = false
        !noToaster &&
          self.rootStore.showApiError({
            error,
            defaultError: 'winnerDataFailed',
            sentryLogText: 'getWinnersData',
          })
        return self.winnersData
      }
    }
    self.isUserDetailLoading = false
    return self.winnersData
  }),
})
export const WinnersModel = types
  .model('Winners')
  .extend(withRootStore)
  .actions(winnersActions)
  .volatile(() => ({
    winnersList: [],
    winnersData: {},
    totalRecords: 0,
    currentOffset: 0,
    isUserDetailLoading: true,
    isBasicUserDetailLoading: true,
  }))
  .views(() => ({
    get defaultWinnerData() {
      return defaultWinnerData
    },
  }))

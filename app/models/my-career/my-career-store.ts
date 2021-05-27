import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { DialogStateEnum, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { statsPercentage as defaultStatsPercentage } from './static-store-data'

const myCareerStore = types
  .model('myCareerStore', {
  }).extend(withRootStore)
  .volatile(() => ({
    isStatsLoading: {},
    data: {
      cash: {},
      tournament: {}
    },
    filter: {},
    noStatisticFound: false
  }))
  .actions((self) => {

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
    }

    const setFilter = (screenId: string, miniGameType: number) => {
      self.filter = { ...self.filter, [screenId]: miniGameType }
    }

    const getMyCareerStats = flow(function* (screenId: string, gameType: string, userId: [], miniGameType = [], noToaster = false) {
      const payload = { gameType, userId: userId.join(), miniGameType: miniGameType.join() }
      try {
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: true }
        const { kind, msg } = yield Api.getMyCareerStats(payload)
        const { userData } = msg
        self.data[gameType] = userData || {}
        self.noStatisticFound = false
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
        return self.data
      } catch (error) {
        self.data[gameType] = {}
        self.noStatisticFound = [121, 103].includes(error.code)
        if (!noToaster) {
          if (error.code === 121) {
            showDialog(screenId, DialogStateEnum.NONE, 'accountApi.noCareerStatisticsFoundHeader', 'accountApi.noCareerStatisticsFoundMessage')
          } else {
            Sentry.log(`Get my career stats: ${error}`)
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.getMyCarrerStatsFailed'
            })
          }
        }
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
        return self.data
      }
    })

    return {
      getMyCareerStats,
      showDialog,
      setFilter
    }
  })

export default myCareerStore

import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, DialogStateEnum, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { statsPercentage as defaultStatsPercentage } from './static-store-data'

const myCareerStore = types
  .model('myCareerStore', {
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel)
  })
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
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }
    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }
    const setFilter = (screenId: string, miniGameType: number) => {
      self.filter = { ...self.filter, [screenId]: miniGameType }
    }

    const getMyCareerStats = flow(function* (screenId: string, gameType: string, userId: [], miniGameType = []) {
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
        if (error.code === 121) {
          showDialog(screenId, DialogStateEnum.NONE, 'accountApi.noCareerStatisticsFoundHeader', 'accountApi.noCareerStatisticsFoundMessage')
        } else {
          Sentry.log(`Get my career stats: ${JSON.stringify({ error })}`)
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getMyCarrerStatsFailed' })
        }
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
        return self.data
      }
    })

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      removeRequest,
      getMyCareerStats,
      showDialog,
      hideDialog,
      setFilter
    }
  })

export default myCareerStore

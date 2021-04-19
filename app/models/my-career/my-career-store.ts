import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, DialogStateEnum, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { statsPercentage as defaultStatsPercentage } from './static-store-data'

const StatsPercentage = types.model('', {
  cbet: types.number,
  checkRaise: types.number,
  foldToCbet: types.number,
  foldToThreeBet: types.number,
  pfr: types.number,
  steal: types.number,
  threeBet: types.number,
  vpip: types.number,
  wsd: types.number,
  wtsd: types.number
})

const myCareerStore = types
  .model('myCareerStore', {
    cashPercentage: StatsPercentage,
    tournamentPercentage: StatsPercentage,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel)
  })
  .volatile(() => ({
    isStatsLoading: {},
    noStatisticFound: false
  }))
  .actions((self) => {

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }
    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const setValuesOfPercentage = (gameType, percentValue, miniGameType) => {
      if (gameType === 'tournament') {
        self.tournamentPercentage = percentValue[miniGameType]
      }
      if (gameType === 'cash') {
        self.cashPercentage = percentValue[miniGameType]
      }
    }

    const getMyCareerStats = flow(function* (screenId: string, gameType: string, userId: number, miniGameType = 0) {
      const payload = { gameType, userId, miniGameType }
      try {
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: true }
        const { kind, msg } = yield Api.getMyCareerStats(payload)
        const { percentData } = msg
        if (percentData) {
          setValuesOfPercentage(gameType, msg.percentData, miniGameType)
        }
        self.noStatisticFound = false
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
        return {
          tournament: self.tournamentPercentage,
          cash: self.cashPercentage,
          noStatisticFound: false
        }
      } catch (error) {
        Sentry.log(JSON.stringify({ error }))
        setValuesOfPercentage(gameType, { 0: defaultStatsPercentage }, 0)
        self.noStatisticFound = [121, 103].includes(error.code)
        if (error.code === 121) {
          showDialog(screenId, DialogStateEnum.NONE, 'accountApi.noCareerStatisticsFoundHeader', 'accountApi.noCareerStatisticsFoundMessage')
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getMyCarrerStatsFailed' })
        }
        self.isStatsLoading = { ...self.isStatsLoading, [screenId]: false }
        return {
          tournament: self.tournamentPercentage,
          cash: self.cashPercentage,
          noStatisticFound: error.code === 121
        }
      }
    })

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      removeRequest,
      getMyCareerStats,
      showDialog,
      hideDialog
    }
  })

export default myCareerStore

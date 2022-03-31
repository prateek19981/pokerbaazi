import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { userData as defaultUserData } from './winners-data'
import { withRootStore } from '../../models/extensions/with-root-store'

export const WinnersModel = types
  .model('Winners', {}).extend(withRootStore)
  .volatile(() => ({
    winnersList: [],
    userData: {
      userName: '',
      fullName: '',
      image: 0,
      mobile: '',
      location: '',
      regDate: '',
      totalWinnings: 0,
      tournamentsWon: 0,
      tournamentsCashed: 0,
      tournamentsPlayed: 0,
      recentActivities: [],
      topScores: [],
      topScoresCash: []
    },
    totalRecords: 0,
    isUserDetailLoading: true,
    isBasicUserDetailLoading: true,
  }))
  .actions(self => ({
    updateWinnerListData: (data, reset) => {
      if (reset) {
        self.winnersList = data
      } else {
        self.winnersList.push(...data)
      }
    },
    setBasicUserDetailLoading: (value) => {
      self.isBasicUserDetailLoading = value
    },
    updateWinnerUserData: (data) => {
      self.userData = data
    },
    resetWinnerUserData: () => {
      self.userData = {
        userName: '',
        fullName: '',
        image: 0,
        mobile: '',
        location: '',
        regDate: '',
        totalWinnings: 0,
        tournamentsWon: 0,
        tournamentsCashed: 0,
        tournamentsPlayed: 0,
        recentActivities: [],
        topScores: [],
        topScoresCash: []
      }
    }
  }))
  .actions(self => ({

    fetchHeader: flow(function* (screenId: string, offset = 0, limit = 10) {
      try {
        const params = [
          { key: 'offset', value: offset },
          { key: 'limit', value: limit },
        ]
        const { msg } = yield Api.getWinners(params)
        const { winnersListData, totalRecords } = msg
        self.totalRecords = totalRecords
        if (msg) {
          self.updateWinnerListData(winnersListData, offset === 0)
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.winnerListFailed',
          })
        }
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'winnerListFailed', sentryLogText: 'getWinners' })
      }
    }),

    fetchUserDetails: flow(function* (screenId: string, winnerId: number, noToaster = false, infoParams = []) {
      self.isUserDetailLoading = true
      const params = [
        { key: 'winner_id', value: winnerId },
      ]
      if (infoParams.length) {
        params.push({ key: 'info_params', value: infoParams })
      }
      try {
        const { msg } = yield Api.getWinnersUser(params)
        const { winnerUserData } = msg
        if (msg) {
          self.updateWinnerUserData(winnerUserData)
        } else if (!noToaster) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.winnerDataFailed',
          })
        }
        self.isUserDetailLoading = false
        return self.userData
      } catch (error) {
        self.isUserDetailLoading = false
        self.isUserDetailLoading = false
        !noToaster && self.rootStore.showApiError({ error, defaultError: 'winnerDataFailed', sentryLogText: 'getWinnersUser' })
        return defaultUserData
      }
    })
  }))

export type WinnersStoreType = typeof WinnersModel.Type;

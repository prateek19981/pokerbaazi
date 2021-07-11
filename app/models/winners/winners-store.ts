import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { Sentry } from '@services'
import { userData as defaultUserData } from './winners-data'
import { withRootStore } from '../../models/extensions/with-root-store'

const WinnersHeader = types
  .model('WinnersHeader', {}).extend(withRootStore)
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
      recentActivities: []
    },
    totalRecords: 0,
    isUserDetailLoading: true,
  }))
  .actions(self => ({
    updateWinnerListData: (data, reset) => {
      if (reset) {
        self.winnersList = data
      } else {
        self.winnersList.push(...data)
      }
    },
    updateWinnerUserData: (data) => {
      self.userData = data
    },
  }))
  .actions(self => ({

    fetchHeader: flow(function* (screenId: string, offset = 0, limit = 10) {
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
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
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerListFailed',
        }
        Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchUserDetails: flow(function* (screenId: string, winnerId: number, noToaster = false) {
      const params = [
        { key: 'winner_id', value: winnerId },
      ]
      try {
        self.isUserDetailLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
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
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerDataFailed',
        }
        self.isUserDetailLoading = false
        self.isUserDetailLoading = false
        Sentry.log(`Fetch tournament winners profile details: ${{ error: snackbarData, id: screenId }}`)
        !noToaster && self.rootStore.ToasterStore.showSnackbar(snackbarData)
        return defaultUserData
      }
    })
  }))

export default WinnersHeader

import { applySnapshot, flow, types } from 'mobx-state-tree'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'
import { useLocalStore } from 'mobx-react-lite'
// import { LeaderBoardGameType } from './constant'
import AsyncStorage from '@react-native-community/async-storage'

const WinnersList = types.model('WinnersList', {
  winnerId: types.number,
  userName: types.string,
  rank: types.number,
  amount: types.number,
  image: types.maybeNull(types.string),
})
const TorneyWinners = types
  .model('TorneyWinners', {
    tournamentName: types.string,
    date: types.string,
    prize: types.number,
    winners: types.array(WinnersList),

  })
const RecentActivity = types.model('recentActivity', {
  date: types.string,
  prize: types.number,
  rank: types.number,
  tournamentName: types.string,
})
const WinnerUserData = types
  .model('WinnerUserData', {
    userName: types.string,
    fullName: types.string,
    image: types.maybeNull(types.string),
    mobile: types.string,
    location: types.string,
    regDate: types.string,
    totalWinnings: types.number,
    tournamentsWon: types.number,
    tournamentsCashed: types.number,
    tournamentsPlayed: types.number,
    recentAcitivities: types.array(RecentActivity),

  })
const WinnersHeader = types
  .model('WinnersHeader', {
    winnersList: types.array(TorneyWinners),
    userData: WinnerUserData,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
    isLoad: false,
  })
  .volatile(() => ({
    isLoading: false,
    loadMore: true,
    isuserDetailLoading: true,
  }))
  .actions((self) => {

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }
    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const updateLoadingStatus = (status: boolean) => {
      self.isLoading = status
    }

    const updateWinnerListData = (data, reset) => {
      if (reset) {
        self.loadMore = data.length >= 10
        self.winnersList = data
      } else {
        if (data.length < 10) self.loadMore = false
        self.winnersList.push(...data)
      }
    }

    const updateWinnerUserData = (data) => {
      self.userData = data
    }

    const fetchHeader = flow(function* (screenId: string, offset = 0, limit = 10) {
      try {
        // self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const params = [
          { key: 'offset', value: offset },
          { key: 'limit', value: limit },
        ]
        const { msg } = yield Api.getWinners(params)
        const { winnersListData } = msg
        if (msg) {
          updateWinnerListData(winnersListData, offset === 0)
        } else {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.winnerListFailed',
          })
        }
        self.isLoading = false
        self.isLoad = true
        const { response } = msg
      } catch (e) {
        console.error(e)
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.winnerListFailed',
        })
      }
    })

    const fetchUserDetails = flow(function* (screenId: string, winnerId: number) {
      const params = [
        { key: 'winner_id', value: winnerId },
      ]
      try {
        self.isuserDetailLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const { msg } = yield Api.getWinnersUser(params)
        const { winnerUserData } = msg
        if (msg) {
          updateWinnerUserData(winnerUserData)
        } else {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.winnerDataFailed',
          })
        }
        self.isuserDetailLoading = false
        const { response } = msg
      } catch (e) {
        self.isuserDetailLoading = false
        console.error(e)
        self.isuserDetailLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.winnerDataFailed',
        })
      }
    })
    return { fetchHeader, fetchUserDetails, updateLoadingStatus }
  })

export default WinnersHeader

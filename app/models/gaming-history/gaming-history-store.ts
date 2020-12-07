import { flow, types } from 'mobx-state-tree'
import moment from 'moment'
import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { err } from 'react-native-svg/lib/typescript/xml'

const HandSummaryListItem = types.model('HandSummaryListItem', {
  playerCards: types.array(types.string),
  position: types.string,
  username: types.string,
  winLoss: types.number,
  winType: types.string,
})

const usersActionItem = types.model('usersAction', {
  action: types.string,
  bet: types.number,
  position: types.string,
  username: types.string
})

const HandHistoryDetailItem = types.model('HandHistoryDetailItem', {
  tableCards: types.maybeNull(types.array(types.string)),
  usersAction: types.maybeNull(types.array(usersActionItem))
})

const HandHistoryDetail = types.model('HandDetailList', {
  flop: HandHistoryDetailItem,
  preFlop: HandHistoryDetailItem,
  river: HandHistoryDetailItem,
  turn: HandHistoryDetailItem
})

const CashGameTableItem = types.model('CashGameTableItem', {
  blinds: types.string,
  buyIn: types.number,
  gameType: types.string,
  minigamesTypeId: types.number,
  startGameTime: types.string,
  winLoss: types.number,
  internalRef: types.optional(types.string, '')
})

const TournamentGameTableItem = types.model('TournamentGameTableItem', {
  rank: types.number,
  buyIn: types.number,
  internalRef: types.string,
  minigamesTypeId: types.number,
  startGameTime: types.string,
  tournamentName: types.string,
  winnings: types.number
})

const HandItem = types.model('HandItem', {
  handId: types.string,
  startDateTime: types.string,
  tableRit: types.boolean,
  winLoss: types.number,
  playerCards: types.array(types.string),
  tableCards: types.array(types.string),
  tableRitCards: types.array(types.maybeNull(types.string))
})

const HandsHistory = types.model('HandsHistory', {
  totalRecords: types.number,
  blinds: types.string,
  buyIn: types.number,
  gameType: types.string,
  minigamesTypeId: types.number,
  startDateTime: types.string,
  tournamentName: types.string,
  winLoss: types.number,
  hands: types.array(HandItem)
})

const GamingHistoryStore = types
  .model('GamingHistoryStore', {
    gameType: types.string,
    cashGameTableHistoryList: types.array(CashGameTableItem),
    tournamentGameTableHistoryList: types.array(TournamentGameTableItem),
    selectedInternalRef: types.string,
    selectedHandIndex: types.number,
    handsHistory: HandsHistory,
    handHistorySummaryList: types.array(HandSummaryListItem),
    handHistoryDetail: HandHistoryDetail,
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoading: false,
    selectedFilter: {}
  }))
  .actions((self) => {
    const setGameType = (gameType: string) => { self.gameType = gameType }
    const setSelectedInternalRef = (handRefId: string) => { self.selectedInternalRef = handRefId }
    const setSelectedHandIndex = (index: number) => { self.selectedHandIndex = index }

    const getTableHistory = flow(function* (screenId: string, game: string) {
      const DEFAULT_DATE = moment().format('YYYY-MM-DD')
      try {
        self.isLoading = true
        const payload = [
          { key: 'game_type', value: game },
          { key: 'from_date', value: self.selectedFilter[game]?.fromDate || DEFAULT_DATE },
          { key: 'to_date', value: self.selectedFilter[game]?.toDate || DEFAULT_DATE }
        ]
        const data = yield Api.getTableHistory(payload)
        const { kind, msg } = data
        const { gameType, cashGameTableList, tournamentGameTableList } = msg
        if (gameType === 'cash') {
          self.cashGameTableHistoryList = cashGameTableList
        } else if (gameType === "tournament") {
          self.tournamentGameTableHistoryList = tournamentGameTableList
        }
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getTableHistoryFailed',
        })
      }
    })

    const getHandHistory = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const payload = [
          { key: 'game_type', value: self.gameType },
          { key: 'internal_ref_no', value: self.selectedInternalRef }
        ]
        const data = yield Api.getHandHistory(payload)
        const { kind, msg } = data
        self.handsHistory = msg
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getHandHistoryFailed',
        })
      }
    })

    const getHandHistoryDetail = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const payload = [
          { key: 'game_type', value: self.gameType },
          { key: 'hand_id', value: self.handsHistory.hands[self.selectedHandIndex].handId }
        ]
        const data = yield Api.getHandHistoryDetail(payload)
        const { kind, msg } = data
        const { type, summaryList, detailList } = msg
        self.handHistorySummaryList = summaryList
        self.handHistoryDetail = detailList
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getHandHistoryDetailFailed',
        })
      }
    })

    const getFromToDate = (selectedFilter) => {
      const dateFormat = 'YYYY-MM-DD'
      switch (selectedFilter) {
        case 'Today': {
          const todayDate = moment().format(dateFormat)
          return { fromDate: todayDate, toDate: todayDate }
        }
        case 'Yesterday': {
          const yesterdayDate = moment().subtract(1, 'days').format(dateFormat)
          return { fromDate: yesterdayDate, toDate: yesterdayDate }
        }
        case 'Last 7 Days': {
          const fromDate = moment().subtract(7, 'days').format(dateFormat)
          const toDate = moment().subtract(0, 'days').format(dateFormat)
          return { fromDate, toDate }
        }
        case 'Last Month': {
          const fromDate = moment().subtract(1, 'months').startOf('month').format(dateFormat)
          const toDate = moment().subtract(1, 'months').endOf('month').format(dateFormat)
          return { fromDate, toDate }
        }
        default: return { fromDate: '', toDate: '' }
      }
    }

    const setFilter = flow(function*(screenId, selectedFilter: string) {
      if (self.selectedFilter[self.gameType] !== selectedFilter) {
        const { fromDate, toDate } = getFromToDate(selectedFilter)
        self.selectedFilter = {
          ...self.selectedFilter,
          [self.gameType]: { value: selectedFilter, fromDate, toDate }
        }
        yield getTableHistory(screenId, self.gameType)
      }
    })

    // const updateGamingHistorySummaryStore = (data) => {
    //   self.summary = data
    // }

    // const getGamingHistorySummary = flow(function* (screenId: string) {
    //   try {
    //     self.isLoading = true
    //     self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
    //     const data = yield Api.getGamingHistorySummary()
    //     const { msg = {} } = data
    //     updateGamingHistorySummaryStore(msg)
    //     self.isLoading = true
    //     self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
    //   } catch (error) {
    //     self.isLoading = false
    //     self.snackbars.put({
    //       id: screenId,
    //       status: SnackbarStatusEnum.ERROR,
    //       error: 'accountApi.getGamingHistorySummaryFailed',
    //     })
    //     // console.log('account-api-invokes.getGamingHistorySummary.failed')
    //   }
    // })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      clearRequests,
      removeRequest,
      setGameType,
      setFilter,
      getTableHistory,
      setSelectedInternalRef,
      getHandHistory,
      setSelectedHandIndex,
      getHandHistoryDetail
    }
  })

export default GamingHistoryStore

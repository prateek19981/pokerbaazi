import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'
import moment from 'moment'
import { Api } from '../../services/account-api/network/api'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'

const HandSummaryListItem = types.model('HandSummaryListItem', {
  playerCards: types.array(types.string),
  position: types.string,
  username: types.string,
  winLoss: types.string,
  winType: types.string,
})

const usersActionItem = types.model('usersAction', {
  action: types.string,
  bet: types.string,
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
  blinds: types.maybeNull(types.string),
  buyIn: types.string,
  gameType: types.maybeNull(types.string),
  minigamesTypeId: types.maybeNull(types.number),
  startGameTime: types.string,
  winLoss: types.string,
  internalRef: types.string
})

const TournamentGameTableItem = types.model('TournamentGameTableItem', {
  rank: types.number,
  buyIn: types.string,
  internalRef: types.string,
  minigamesTypeId: types.number,
  startGameTime: types.string,
  tournamentName: types.string,
  winLoss: types.string
})

const HandItem = types.model('HandItem', {
  handId: types.string,
  startDateTime: types.string,
  tableRit: types.boolean,
  winLoss: types.string,
  playerCards: types.array(types.string),
  tableCards: types.array(types.string),
  tableRitCards: types.array(types.maybeNull(types.string))
})

const HandsHistory = types.model('HandsHistory', {
  totalRecords: types.maybeNull(types.number),
  blinds: types.string,
  buyIn: types.string,
  gameType: types.string,
  minigamesTypeId: types.number,
  startDateTime: types.string,
  tournamentName: types.maybeNull(types.string),
  winLoss: types.string,
  hands: types.array(HandItem),
  rank: types.maybeNull(types.number)
})

const TotalRecords = types.model('TotalRecords', {
  cash: types.number,
  tournament: types.number,
  session: types.number
})

const Offsets = types.model('TotalRecords', {
  cash: types.number,
  tournament: types.number,
  session: types.number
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
    totalRecords: TotalRecords,
    offsets: Offsets,
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isTableHistoryLoading: {
      cash: false,
      tournament: false
    },
    isTableHistoryAppending: {
      cash: false,
      tournament: false
    },
    isHandHistoryLoading: false,
    isHandSessionHistoryAppending: false,
    isHandHistoryDetailLoading: false,
    selectedFilter: {}
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const setGameType = (gameType: string) => { self.gameType = gameType }
    const setSelectedInternalRef = (handRefId: string) => { self.selectedInternalRef = handRefId }
    const setSelectedHandIndex = (index: number) => { self.selectedHandIndex = index }

    const getTableHistory = flow(function* (screenId: string, game: string) {
      try {
        const isOffsetIncreased = self.offsets[game] > 0
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: !isOffsetIncreased }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: isOffsetIncreased }
        const { fromDate = '', toDate = '' } = self.selectedFilter[game] || {}
        const payload = [
          { key: 'game_type', value: game },
          { key: 'from_date', value: fromDate },
          { key: 'to_date', value: toDate },
          { key: 'offset', value: self.offsets[game] }
        ]
        const data = yield Api.getTableHistory(payload)
        const { kind, msg } = data
        const { gameType, cashGameTableList, tournamentGameTableList, totalRecords } = msg
        if (gameType === 'cash') {
          self.cashGameTableHistoryList = isOffsetIncreased ? self.cashGameTableHistoryList.concat(cashGameTableList) : cashGameTableList
          self.totalRecords.cash = totalRecords
        } else if (gameType === "tournament") {
          self.tournamentGameTableHistoryList = isOffsetIncreased ? self.tournamentGameTableHistoryList.concat(tournamentGameTableList) : tournamentGameTableList
          self.totalRecords.tournament = totalRecords
        }
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: false }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: false }
      } catch (error) {
        Sentry.log(`Get table history: ${JSON.stringify({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
        })}`)
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: false }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: false }
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getTableHistoryFailed',
        })
      }
    })

    const getHandHistory = flow(function* (screenId: string) {
      try {
        const isOffsetIncreased = self.offsets.session > 0
        self.isHandHistoryLoading = !isOffsetIncreased
        self.isHandSessionHistoryAppending = isOffsetIncreased
        const payload = [
          { key: 'game_type', value: self.gameType },
          { key: 'internal_ref_no', value: self.selectedInternalRef },
          { key: 'offset', value: self.offsets.session }
        ]
        const data = yield Api.getHandHistory(payload)
        const { kind, msg } = data
        if (isOffsetIncreased) {
          const hands = self.handsHistory.hands.concat(msg.hands)
          self.handsHistory = { ...msg, hands }
        } else {
          self.handsHistory = msg
        }
        self.isHandHistoryLoading = false
        self.isHandSessionHistoryAppending = false
      } catch (error) {
        Sentry.log(`Get hand history: ${JSON.stringify({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
        })}`)
        self.isHandHistoryLoading = false
        self.isHandSessionHistoryAppending = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getHandHistoryFailed',
        })
      }
    })

    const getHandHistoryDetail = flow(function* (screenId: string) {
      try {
        self.isHandHistoryDetailLoading = true
        const payload = [
          { key: 'game_type', value: self.gameType },
          { key: 'hand_id', value: self.handsHistory.hands[self.selectedHandIndex].handId }
        ]
        const data = yield Api.getHandHistoryDetail(payload)
        const { kind, msg } = data
        const { type, summaryList, detailList } = msg
        self.handHistorySummaryList = summaryList
        self.handHistoryDetail = detailList
        self.isHandHistoryDetailLoading = false
      } catch (error) {
        Sentry.log(`Get hand history details: ${JSON.stringify({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
        })}`)
        self.isHandHistoryDetailLoading = false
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
        case 'Last 30 Days': {
          const fromDate = moment().subtract(30, 'days').format(dateFormat)
          const toDate = moment().subtract(0, 'days').format(dateFormat)
          return { fromDate, toDate }
        }
        default: return { fromDate: '', toDate: '' }
      }
    }

    const setFilter = flow(function*(screenId, selectedFilter: string, gameType?: string) {
      if (gameType && !self.gameType) setGameType(gameType)
      if (self.selectedFilter[self.gameType] !== selectedFilter) {
        const { fromDate, toDate } = getFromToDate(selectedFilter)
        self.selectedFilter = {
          ...self.selectedFilter,
          [self.gameType]: { value: selectedFilter, fromDate, toDate }
        }
        self.offsets[self.gameType] = 0
        yield getTableHistory(screenId, self.gameType)
      }
    })

    const increaseOffset = (offsetKey) => {
      self.offsets[offsetKey] = self.offsets[offsetKey] + 1
    }

    const resetOffset = (offsetKey) => {
      self.offsets[offsetKey] = 0
    }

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
      getHandHistoryDetail,
      increaseOffset,
      resetOffset,
      showDialog,
      hideDialog
    }
  })

export default GamingHistoryStore

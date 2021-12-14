import { flow, Instance, types } from 'mobx-state-tree'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { LOBBY_TYPE } from '@constants'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    zoomGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    cashGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    zoomList: [],
    isLoading: true,
    isFailed: false,
    isZoomLoading: true,
    isZoomFailed: false,
    openBuyInModal: false,
    zoomLobbyName: null,
    zoomTableData: {},
    zoomLobbyData: {}
  }))
  .views((self) => ({
    get filteredList() {
      const filteredListData = self.filterDetails.filter(self.list, self.zoomList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get cashGameList() {
      const filteredListData = self.filterDetails.filter(self.list)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get zoomGameList() {
      const filteredListData = self.filterDetails.filter([], self.zoomList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
      self.filterDetails.setBuyInRange(list)
    },
    setZoomList: (list) => {
      self.zoomList = list || []
    },
    clearList: () => {
      self.list = []
    },
    setLoader: function (loading) {
      self.isZoomLoading = loading
    },
    setBuyInModal: function (openModal) {
      self.openBuyInModal = openModal
    },
    setZoomLobbyName: function (name) {
      self.zoomLobbyName = name
    },
    setZoomTableData: function (data) {
      self.zoomTableData = data
    },
    setZoomLobbyData: function(data) {
      self.zoomLobbyData = data
    },
    convertZoomList: function (list) {
      return list.map((item) => {
        return {
          ...item,
          playersCount: item.joinedUserCount,
          gameId: item.miniGameTypeId,
          listType: item.gameType,
        }
      })
    },
  }))
  .actions((self) => ({
    fetch: flow(function* (listType: string) {
      self.isLoading = true
      self.isFailed = false
      const response = yield self.env.lobbyConnector.getTableGroupList(LOBBY_TYPE.CASH_GAME, 1)
      if (response && response.success) {
        self.filterDetails.setListType(listType)
        self.cashGameDetails.setListType(listType)
        self.setList(response.list)
        self.isLoading = false
        return response.list
      } else {
        self.isFailed = true
      }
    }),
    fetchZoomList: flow(function* (listType: string) {
      self.isZoomLoading = true
      self.isZoomFailed = false
      const zoomDataListener = (type, event, data) => {
        if (event === 'zoom-games') {
          // self.filterDetails.setListType(listType)
          self.setZoomList(self.convertZoomList(data))
          self.setLoader(false)
        } else if (event === 'open-zoom-buy-in') {
          self.setBuyInModal(true)
          self.setZoomLobbyData(data)
        } else if (event === 'zoom-go-to-table') {
          self.setZoomTableData(data)
        }
      }
      self.env.sfsConnector[8080].on('sfsConnector', zoomDataListener)
      yield self.env.sfsConnector[8080].getLobbyDetails(11)
    }),
    joinZoomLobby: flow(function* (zoomLobbyName) {
      self.setZoomLobbyName(zoomLobbyName)
      yield self.env.sfsConnector[8080].joinRoomRequest(zoomLobbyName)
    }),
    leaveZoomLobby: flow(function* (zoomLobbyName) {
      yield self.env.sfsConnector[8080].leaveRoomRequest(zoomLobbyName)
      self.setZoomLobbyName('')
      self.setZoomLobbyData({})
      self.setBuyInModal(false)
    }),
    joinZoomGameRequest: flow(function* (buyInAmount) {
      yield self.env.sfsConnector[8080].joinZoomGameRequest(buyInAmount, self.zoomLobbyName)
    }),
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}

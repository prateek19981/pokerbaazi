import { flow, Instance, types } from 'mobx-state-tree'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { LOBBY_TYPE } from '@constants'
import { config } from '@config'
import { withRootStore } from '@models'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withRootStore)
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
    zoomLobbyServerAddress: '',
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
    setZoomLobbyAddress: function (address: string) {
      const [_address] = address.split(';')
      self.zoomLobbyServerAddress = _address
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
        self.isLoading = false
      }
    }),
    fetchZoomList: flow(function* (listType: string) {
      self.isZoomLoading = true
      self.isZoomFailed = false

      const zoomDataListener = (type, event, data) => {
        if (event === 'zoom-games') {
          // self.filterDetails.setListType(listType)Home-cas
          self.setZoomList(self.convertZoomList(data.list))
          self.setLoader(false)
          self.setZoomLobbyAddress(data.serverAddress)
        }
      }
      self.env.sfsConnector[config.SFS_SERVER.address].once('sfsConnector', zoomDataListener)
      yield self.env.sfsConnector[config.SFS_SERVER.address].getLobbyDetails(11)
    }),
    connectToZoomLobby: flow(function* (serverAddress: string) {}),
    joinZoomLobby: flow(function* (zoomLobbyName) {
      const zoomLobbyListener = (type, data, event) => {
        if (event === 'open-zoom-buy-in') {
          self.setBuyInModal(true)
        } else if (event === 'zoom-go-to-table') {
          self.setZoomTableData(data)
        }
      }
      console.log(self.zoomLobbyServerAddress, 'zoomLobbyAdd')
      if (self.rootStore.isZoomLobbyConnected) {
        self.setZoomLobbyName(zoomLobbyName)
        yield self.env.sfsConnector[self.zoomLobbyServerAddress].joinRoomRequest(zoomLobbyName)
      } else {
        const loginListener = async() => {
          self.setZoomLobbyName(zoomLobbyName)
          await self.env.sfsConnector[self.zoomLobbyServerAddress].joinRoomRequest(zoomLobbyName)
        }
        const zoomLobbyConnector = self.env.getSfsConnector(self.zoomLobbyServerAddress)
        self.rootStore.setZoomLobbyConnector(zoomLobbyConnector)
        zoomLobbyConnector.initSFS()
        zoomLobbyConnector.once('sfsConnector', zoomLobbyListener)
        zoomLobbyConnector.once('login_success', loginListener)
      }
    }),
    leaveZoomLobby: flow(function* (zoomLobbyName) {
      yield self.env.sfsConnector[self.zoomLobbyServerAddress].leaveRoomRequest(zoomLobbyName)
      self.setZoomLobbyName('')
      self.setBuyInModal(false)
    }),
    joinZoomGameRequest: flow(function* (buyInAmount, zoomLobbyName = self.zoomLobbyName) {
      yield self.env.sfsConnector[self.zoomLobbyServerAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName)
    }),
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}

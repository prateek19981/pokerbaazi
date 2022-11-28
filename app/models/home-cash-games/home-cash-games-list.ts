import { flow, Instance, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, LOBBY_ID, LOBBY_TYPE } from '@constants'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../../models/extensions/with-root-store'

import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { Device } from '@baazi-games/rn-utils-device'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    zoomFilterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    zoomGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    cashGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    zoomList: [],
    isLoading: true,
    initialization: false,
    isFailed: false,
    zoomLobbyServerAddress: '',
    openSelectedTable: {},
    zoomOnlinePlayers: 0,
    activeLeaderboards: {},
    isFilterModalVisible: false,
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
      const filteredListData = self.zoomFilterDetails.filter(self.list, self.zoomList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
      self.filterDetails.setBuyInRange(list)
    },
    setInitialization: (initialization) => {
      self.initialization = initialization || false
    },
    setZoomList: (list) => {
      self.zoomList = list || []
    },
    clearList: () => {
      self.list = []
      self.zoomList = []
    },
    clearSelectedCashGameFilters: () => {
      self.filterDetails.resetFilter()
      self.zoomFilterDetails.resetFilter()
    },
    setOpenSelectedTable: function(data) {
      self.openSelectedTable = data
    },
    convertZoomList: function (list) {
      return list.map((item) => {
        const [address] = item.serverAddress.split(';')
        return {
          ...item,
          playersCount: item.joinedUserCount,
          gameId: item.miniGameTypeId,
          listType: item.coinTypeId === 2 ? 'practiceGame' : 'cashGame',
          id: item.roomName + '_' + item.configId,
          serverAddress: address,
          newGameEngine: true,
        }
      })
    },

    getSingleItemByCoinTypeGameId: (coinType: COIN_TYPE = COIN_TYPE.PRACTICE, gameId: GAME_ID[] = [GAME_ID.HOLD_EM]) => {
      let practiceItem = null
      self.list.forEach((item) => {
        if (item.coinType === coinType && gameId.includes(item.gameId)) {
          if (!practiceItem || item.playersCount > practiceItem.playersCount) {
            practiceItem = item
          }
        }
      })
      return practiceItem
    },
    setIsFilterModalVisible: (value: boolean) => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    },
    getActiveLeaderboards: flow(function* () {
      const payload = [
        { key: 'contains_type', value: 'all' }
      ]
      try {
        const response = yield Api.getActiveLeaderboards(payload)
        self.activeLeaderboards = response?.msg?.result
      } catch (e) {
        Sentry.log(`Error in fetching active leaderboards -${e}`)
      }
    }),
  }))
  .actions((self) => ({
    fetchCashGameList: flow(function* (listType: string) {
      const response = yield self.env.lobbyConnector.getTableGroupList(LOBBY_TYPE.CASH_GAME, 1)
      if (response && response.success) {
        self.filterDetails.setListType(listType)
        self.cashGameDetails.setListType(listType)
        const cashGameListTags = self.rootStore.AppStaticConfigStore.cashGameListTags
        return response.list.map((item) => {
          const key = `${item.gameId}_${item.bigBlind}`
          return {
            ...item,
            imageUrl: cashGameListTags[key]?.imageUrl || '',
            imageWidth: cashGameListTags[key]?.imageWidth || 0,
            imageHeight: cashGameListTags[key]?.imageHeight || 0
          }
        })
      } else {
        self.isFailed = true
        self.isLoading = false
      }
      return null
    }),
    fetchZoomList: flow(function* (listType) {
      if (self.rootStore.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled) {
        try {
          const response = yield Api.getLobbyList({ lobbyId: listType === 'practiceGame' ? [LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD, LOBBY_ID.RING_GAME] : [LOBBY_ID.ZOOM_GAME] })
          self.zoomOnlinePlayers = response?.msg?.onlinePlayers || 0
          return self.convertZoomList(response?.msg?.list)
        } catch (e) {
          Sentry.log(`Error in fetching lobby list -${e}`)
        }
      }
      return null
    })
  }))
  .actions((self) => ({
    fetch: flow(function* (listType: string) {
      self.isLoading = true
      self.isFailed = false

      const fetchListArr = [yield self.fetchCashGameList(listType)]

      fetchListArr.push(yield self.fetchZoomList(listType))
      const result = yield Promise.all(fetchListArr)

      const [cashGameList, zoomGameList] = result || []

      self.setZoomList(zoomGameList || [])

      if (cashGameList) {
        self.setList(cashGameList)
      }

      self.isLoading = false
    }),
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}

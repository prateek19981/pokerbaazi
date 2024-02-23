import { flow, types } from 'mobx-state-tree'

import { LOBBY_TYPE } from '@constants'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

import { defaultFilterValues, HomeOpenFaceListFilterModel } from './home-open-face-list-filter'

export const HomeOpenFaceGroupsListModel = types
  .model('HomeOpenFaceGroupsListModel')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeOpenFaceListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    isLoading: true,
    initialization: false,
    isFailed: false,
    openSelectedTable: {},
    activeLeaderboards: {},
    isFilterModalVisible: false,
  }))
  .views((self) => ({
    get filteredList() {
      const filteredListData = self.filterDetails.filter(self.list)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
      self.filterDetails.setBuyInRange(list)
    },
    setInitialization: (initialization: boolean) => {
      self.initialization = initialization || false
    },
    clearList: () => {
      self.list = []
    },
    clearSelectedOFCFilters: () => {
      self.filterDetails.resetFilter()
    },
    setOpenSelectedTable: function (data) {
      self.openSelectedTable = data
    },
    setIsFilterModalVisible: (value: boolean) => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    },
  }))
  .actions((self) => ({
    fetch: flow(function* () {
      self.isLoading = true
      self.isFailed = false

      const response = yield self.env.lobbyConnectorOFC.getTableGroupList(LOBBY_TYPE.OPEN_FACE, 1)

      if (response && response.success) {
        self.setList(response.list)
        self.isFailed = false
      } else {
        self.isFailed = true
      }
      self.isLoading = false
    }),
  }))

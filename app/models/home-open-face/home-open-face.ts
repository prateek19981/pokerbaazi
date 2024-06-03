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
    isFailed: false,
    isFilterModalVisible: false,
  }))
  .views((self) => ({
    get ofcGroupList() {
      const filteredGroupListData = self.filterDetails.filter(self.list)
      self.filterDetails.sortList(filteredGroupListData)
      return filteredGroupListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
    },
    clearList: () => {
      self.list = []
    },
    clearSelectedOFCFilters: () => {
      self.filterDetails.resetFilter()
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
        const ofcGroups: {[key: string]: OFCGameGroupType} = {}
        response.list?.forEach(item => {
          const key = `P-${item.pointValue}-F-${item.fantasyGroupId}`
          if (ofcGroups[key]) {
            ofcGroups[key].playersCount = ofcGroups[key].playersCount + item.playersCount
            if (ofcGroups[key].minBuyIn > item.minBuyIn) {
              ofcGroups[key].minBuyIn = item.minBuyIn
            }
          } else {
            ofcGroups[key] = {
              fantasyGroupId: item.fantasyGroupId,
              minBuyIn: item.minBuyIn,
              playersCount: item.playersCount,
              pointValue: item.pointValue,
              coinType: item.coinType,
            }
          }
        })
        self.setList(Object.values(ofcGroups))
        self.isFailed = false
      } else {
        self.isFailed = true
      }
      self.isLoading = false
    }),
  }))

import { flow, types } from 'mobx-state-tree'

import { COIN_TYPE, GAME_LIST_TYPE, LOBBY_ID, LOBBY_TYPE } from '@constants'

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
    get ofcGroupPracticeList () {
      return self.list
        ?.filter(item => item.coinType === COIN_TYPE.PRACTICE)
        ?.sort((a, b) => {
          if (a.playersCount === b.playersCount) {
            return b.fantasyGroupId - a.fantasyGroupId
          }
          return b.playersCount - a.playersCount
        })
    },
    get isOFCOGEEnabled () {
      return self.rootStore.isLobbyOfcConnected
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
    fetch: flow(function* (listType: GAME_LIST_TYPE = GAME_LIST_TYPE.OPEN_FACE) {
      self.isLoading = true
      self.isFailed = false

      const response = yield self.env.lobbyConnectorOFC.getTableGroupList(LOBBY_TYPE.OPEN_FACE, 1)

      if (response && response.success) {
        const { ofcListTags } = self.rootStore.AppStaticConfigStore
        const ofcGroups: {[key: string]: OFCGameGroupType} = {}

        response.list?.forEach(item => {
          const key = `P-${item.pointValue}-F-${item.fantasyGroupId}-Coin-${item.coinType}`
          const tagKey = `${item.fantasyGroupId}_${item.pointValue}`
          if (ofcGroups[key]) {
            ofcGroups[key].playersCount = ofcGroups[key].playersCount + item.playersCount
            if (ofcGroups[key].minBuyIn > item.minBuyIn) {
              ofcGroups[key].minBuyIn = item.minBuyIn
            }
            ofcGroups[key].tableIds.push(item.ofcId)
          } else {
            ofcGroups[key] = {
              fantasyGroupId: item.fantasyGroupId,
              minBuyIn: item.minBuyIn,
              playersCount: item.playersCount,
              pointValue: item.pointValue,
              coinType: item.coinType,
              lobbyId: LOBBY_ID.OPEN_FACE,
              tableIds: [item.ofcId],
              listType,
              imageUrl: ofcListTags[tagKey]?.imageUrl || '',
              imageWidth: ofcListTags[tagKey]?.imageWidth || 0,
              imageHeight: ofcListTags[tagKey]?.imageHeight || 0,
            }
          }
        })
        const formattedList = Object.values(ofcGroups)
        self.setList(formattedList)
        self.isFailed = false
        return formattedList
      } else {
        self.isFailed = true
      }
      self.isLoading = false
      return []
    }),
  }))

import { flow, types } from 'mobx-state-tree'

import { LOBBY_TYPE } from '@constants'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

import { defaultFilterValues, HomeOpenFaceTablesFilterModel } from './home-open-face-tables-filter'

export const HomeOpenFaceTablesListModel = types
  .model('HomeOpenFaceTablesListModel')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeOpenFaceTablesFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    isLoading: true,
    isFailed: false,
  }))
  .views((self) => ({
    get ofcTableList() {
      let filteredTableListData = self.list
      if (self.filterDetails.headsUp || self.filterDetails.hideFullTables || self.filterDetails.hideEmptyTables) {
        filteredTableListData = self.list.filter(item => {
          let isAllowed = true
          if (self.filterDetails.headsUp) {
            isAllowed = self.filterDetails.getHeadsUpFilteredResult(item)
          }
          if (isAllowed && self.filterDetails.hideFullTables) {
            isAllowed = self.filterDetails.getHideFullTablesFilteredResult(item)
          }
          if (isAllowed && self.filterDetails.hideEmptyTables) {
            isAllowed = self.filterDetails.getHideEmptyTablesFilteredResult(item)
          }
          return isAllowed
        })
      }
      self.filterDetails.sortTableList(filteredTableListData)
      return filteredTableListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
    },
    clearList: () => {
      self.list = []
    },
  }))
  .actions((self) => ({
    fetch: flow(function* (pointValue = undefined, fantasyGroupId = undefined, coinType = 1) {
      self.isLoading = true
      self.isFailed = false

      const response = yield self.env.lobbyConnectorOFC.getTableGroupList(LOBBY_TYPE.OPEN_FACE, 1)

      if (response && response.success) {
        self.setList(response.list.filter(item =>
          item.pointValue === pointValue && item.fantasyGroupId === fantasyGroupId && item.coinType === coinType
        ))
        self.isFailed = false
      } else {
        self.isFailed = true
      }
      self.isLoading = false
    }),
  }))

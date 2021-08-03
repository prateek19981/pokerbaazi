import { flow, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { defaultFilterValues, FilterDetail } from './home-sit-and-go-list-filter'

export const HomeSitAndGoListModel = types
  .model('HomeSitAndGoTablesListModel')
  .props({
    filterDetails: types.optional(FilterDetail, defaultFilterValues),
  })
  .extend(withEnvironment)
  .volatile(() => ({
    list: [],
    isFailed: false,
  }))
  .views(self => ({
    get filteredList() {
      return self.filterDetails.filter(self.list)
    },
  }))
  .actions(self => ({
    setList: list => {
      self.list = list
    },

    clearList: () => {
      self.list = []
    },
  }))
  .actions(self => ({
    fetchSngList: flow(function*(lobbyType: number) {
      self.isFailed = false
      try {
        const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
        if (response && response.success) {
          self.setList(response.list)
        } else {
          self.isFailed = true
        }
      } catch (e) {
        self.isFailed = true
      }
    }),
  }))

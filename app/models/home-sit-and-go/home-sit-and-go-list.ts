import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { defaultFilterValues, FilterDetail } from './home-sit-and-go-list-filter'

export const HomeSitAndGoListModel = types
  .model('HomeSitAndGoTablesListModel')
  .props({
    filterDetails: types.optional(FilterDetail, defaultFilterValues),
  })
  .extend(withEnvironment)
  .volatile(self => ({
    list: [],
    isLoading: true,
    isFailed: false,
    showSngLoader: true,
  }))
  .views(self => ({
    get filteredList() {
      return self.filterDetails.filter(self.list)
    },
  }))
  .actions(self => ({
    setList: list => {
      self.list = list
      self.isLoading = false
    },

    clearList: () => {
      self.list = []
    },

    setShowSngLoader: (value: boolean) => {
      if (self.showSngLoader !== value) self.showSngLoader = value
    },
  }))
  .actions(self => ({
    fetch: flow(function*(lobbyType: number) {
      self.isLoading = true
      self.isFailed = false
      try {
        const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
        if (response && response.success) {
          self.isLoading = false
          self.setList(response.list)
        } else {
          self.isFailed = true
        }
      } catch (e) {
        console.log('e', e)
        self.isFailed = true
      }
    }),
  }))

type SitAndGosTableListType = Instance<typeof HomeSitAndGoListModel>

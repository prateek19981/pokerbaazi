import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

const defaultFilterValues = {
  lowBuyIn: false,
  minBuyIn: false,
  highBuyIn: false,
}

const FilterDetail = types.model('FilterDetail')
  .props({
    lowBuyIn: false,
    midBuyIn: false,
    highBuyIn: false,
  }).actions(self => ({
    applyFilter: (filter) => {
      Object.assign(self, filter)
    }
  }))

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
      const { lowBuyIn, midBuyIn, highBuyIn } = self.filterDetails
      if (!lowBuyIn && !midBuyIn && !highBuyIn) {
        return self.list
      } else {
        const filteredListData = self.list.filter(item => {
          let isAllowed = false

          if (lowBuyIn) {
            isAllowed = isAllowed || item.buyIn <= 100
          }

          if (midBuyIn) {
            isAllowed = isAllowed || (item.buyIn > 100 && item.buyIn < 500)
          }

          if (highBuyIn) {
            isAllowed = isAllowed || item.buyIn > 500
          }

          return isAllowed
        })

        return filteredListData
      }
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

export interface SitAndGoTableList extends SitAndGosTableListType {}

type SitAndGosTableListSnapshotType = SnapshotOut<typeof HomeSitAndGoListModel>

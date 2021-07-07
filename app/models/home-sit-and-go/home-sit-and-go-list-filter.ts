import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  lowBuyIn: false,
  minBuyIn: false,
  highBuyIn: false,
}

export const FilterDetail = types.model('FilterDetail')
  .props({
    lowBuyIn: false,
    midBuyIn: false,
    highBuyIn: false,
  }).actions(self => ({
    applyFilter: (filter) => {
      Object.assign(self, filter)
    },
  })).views(self => ({
    filter: (list) => {
      const { lowBuyIn, midBuyIn, highBuyIn } = self
      if (!lowBuyIn && !midBuyIn && !highBuyIn) {
        return list
      } else {
        const filteredListData = list.filter(item => {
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
    }
  }))

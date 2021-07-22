import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  lowBuyIn: false,
  minBuyIn: false,
  highBuyIn: false,
  hyperTurbo: false,
  turbo: false,
  timeBomb: false,
  satellites: false
}

export const FilterDetail = types.model('FilterDetail')
  .props({
    lowBuyIn: false,
    midBuyIn: false,
    highBuyIn: false,
    hyperTurbo: false,
    turbo: false,
    timeBomb: false,
    satellites: false
  }).actions(self => ({
    applyFilter: (filter) => {
      Object.assign(self, filter)
    },
  })).actions(self => ({
    getTimeBombFilteredResult: (item) => {
      return (self.timeBomb && item.timerTournament)
    },

    getSetellitesFilteredResult: (item) => {
      return (self.satellites && item.isPrizeTicket)
    },

    getSpeedTypeFilterResult: (item) => {
      return (
        (self.hyperTurbo && item.blindIncrementInterval < 5 && item.blindIncrementInterval > 0) ||
        (self.turbo && item.blindIncrementInterval >= 5 && item.blindIncrementInterval <= 7 && item.blindIncrementInterval > 0)
      )
    },

    getBuyInFilteredResult: (item) => {
      return (
        (self.lowBuyIn && item.buyIn <= 100) ||
        (self.midBuyIn && item.buyIn > 100 && item.buyIn < 500) ||
        (self.highBuyIn && item.buyIn > 500)
      )
    }

  })).views(self => ({
    filter: (list) => {
      const { lowBuyIn, midBuyIn, highBuyIn, hyperTurbo, turbo, timeBomb, satellites } = self
      const isBuyInSelected = lowBuyIn || midBuyIn || highBuyIn
      const isSpeedTypeSelected = hyperTurbo || turbo

      if (!isBuyInSelected && !isSpeedTypeSelected && !timeBomb && !satellites) {

        return list

      } else {

        return list.filter(item => {
          let isAllowed = true

          if (timeBomb) {
            isAllowed = isAllowed && self.getTimeBombFilteredResult(item)
          }

          if (satellites) {
            isAllowed = isAllowed && self.getSetellitesFilteredResult(item)
          }

          if (isBuyInSelected) {
            isAllowed = isAllowed && self.getBuyInFilteredResult(item)
          }

          if (isSpeedTypeSelected) {
            isAllowed = isAllowed && self.getSpeedTypeFilterResult(item)
          }

          return isAllowed
        })
      }
    }
  }))

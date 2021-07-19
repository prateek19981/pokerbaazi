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
    getGameTypeFilteredResult: (item) => {
      return (
        (self.timeBomb && item.timerTournament) ||
        (self.hyperTurbo && item.blindIncrementInterval < 5 && item.blindIncrementInterval > 0) ||
        (self.turbo && item.blindIncrementInterval >= 5 && item.blindIncrementInterval <= 7 && item.blindIncrementInterval > 0) ||
        (self.satellites && item.isPrizeTicket)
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
      const isGameTypeSelected = timeBomb || hyperTurbo || turbo || satellites

      if (!isBuyInSelected && !isGameTypeSelected) {

        return list

      } else {

        return list.filter(item => {
          let isAllowed = true

          if (isGameTypeSelected) {
            isAllowed = self.getGameTypeFilteredResult(item)
          }
          if (isAllowed && isBuyInSelected) {
            isAllowed = self.getBuyInFilteredResult(item)
          }

          return isAllowed
        })
      }
    }
  }))

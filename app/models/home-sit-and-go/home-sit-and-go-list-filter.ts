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
  })).views(self => ({
    filter: (list) => {
      const { lowBuyIn, midBuyIn, highBuyIn, hyperTurbo, turbo, timeBomb, satellites } = self
      if (!lowBuyIn && !midBuyIn && !highBuyIn && !hyperTurbo && !turbo && !timeBomb && !satellites) {
        return list
      } else {
        return list.filter(item => {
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

          if (timeBomb) {
            isAllowed = isAllowed || item.timerTournament
          }

          if (hyperTurbo) {
            isAllowed = isAllowed || (item.blindIncrementInterval < 5 && item.blindIncrementInterval > 0)
          }

          if (turbo) {
            isAllowed = isAllowed || (item.blindIncrementInterval >= 5 && item.blindIncrementInterval <= 7 && item.blindIncrementInterval > 0)
          }

          if (satellites) {
            isAllowed = isAllowed || item.isPrizeTicket
          }

          return isAllowed
        })
      }
    }
  }))

import { GAME_ID } from '@constants'
import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  holdem: false,
  plo: false,
  lowBuyIn: false,
  minBuyIn: false,
  highBuyIn: false,
  turbo: false,
  satellites: false
}

export const FilterDetail = types.model('FilterDetail')
  .props({
    holdem: false,
    plo: false,
    lowBuyIn: false,
    midBuyIn: false,
    highBuyIn: false,
    turbo: false,
    satellites: false
  }).actions(self => ({
    resetFilter: () => {
      Object.assign(self, defaultFilterValues)
    },
    applyFilter: (filter) => {
      Object.assign(self, filter)
    },
  })).actions(self => ({
    getSetellitesFilteredResult: (item) => {
      return (self.satellites && item.isPrizeTicket)
    },

    getTurboTypeFilterResult: (item) => {
      return self.turbo && item.blindIncrementInterval >= 5 && item.blindIncrementInterval <= 7 && item.blindIncrementInterval > 0
    },

    getBuyInFilteredResult: (item) => {
      return (
        (self.lowBuyIn && item.buyIn <= 100) ||
        (self.midBuyIn && item.buyIn > 100 && item.buyIn < 500) ||
        (self.highBuyIn && item.buyIn > 500)
      )
    },

    getGameTypeFilteredResult: (item) => {
      return (self.holdem && item.gameId === GAME_ID.HOLD_EM) || (self.plo && [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(item.gameId))
    }

  })).views(self => ({
    filter: (list) => {
      const { holdem, plo, lowBuyIn, midBuyIn, highBuyIn, turbo, satellites } = self
      const isBuyInSelected = lowBuyIn || midBuyIn || highBuyIn

      if (!isBuyInSelected && !turbo && !satellites && !holdem && !plo) {

        return list

      } else {

        return list.filter(item => {
          let isAllowed = true

          if (satellites) {
            isAllowed = isAllowed && self.getSetellitesFilteredResult(item)
          }

          if (isBuyInSelected) {
            isAllowed = isAllowed && self.getBuyInFilteredResult(item)
          }

          if (turbo) {
            isAllowed = isAllowed && self.getTurboTypeFilterResult(item)
          }

          if (holdem || plo) {
            isAllowed = isAllowed && self.getGameTypeFilteredResult(item)
          }

          return isAllowed
        })
      }
    }
  }))

import { GAME_ID } from '@constants'
import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  holdem: false,
  plo: false,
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
    holdem: false,
    plo: false,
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
    },

    getGameTypeFilteredResult: (item) => {
      return (self.holdem && item.gameId === GAME_ID.HOLD_EM) || (self.plo && [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(item.gameId))
    }

  })).views(self => ({
    filter: (list) => {
      const { holdem, plo, lowBuyIn, midBuyIn, highBuyIn, hyperTurbo, turbo, timeBomb, satellites } = self
      const isBuyInSelected = lowBuyIn || midBuyIn || highBuyIn
      const isSpeedTypeSelected = hyperTurbo || turbo

      if (!isBuyInSelected && !isSpeedTypeSelected && !timeBomb && !satellites && !holdem && !plo) {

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

          if (holdem || plo) {
            isAllowed = isAllowed && self.getGameTypeFilteredResult(item)
          }

          return isAllowed
        })
      }
    }
  }))

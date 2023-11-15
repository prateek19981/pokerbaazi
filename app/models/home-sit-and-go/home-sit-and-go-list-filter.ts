import { GAME_ID } from '@constants'
import { types } from 'mobx-state-tree'

const buyInLow = { min: 0, max: 100 }
const buyInMid = { min: 100, max: 1000 }
const buyInHigh = { min: 1000 }

export const defaultFilterValues = {
  holdem: false,
  plo: false,
  buyInLow: false,
  buyInMid: false,
  buyInHigh: false,
  turbo: false,
  satellites: false,
}

export const FilterDetail = types.model('FilterDetail')
  .props({
    holdem: false,
    plo: false,
    buyInLow: false,
    buyInMid: false,
    buyInHigh: false,
    turbo: false,
    satellites: false,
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
      if (!self.buyInLow && !self.buyInMid && !self.buyInHigh) {
        return true
      }
      return (
        (self.buyInLow && item.buyIn >= buyInLow.min && item.buyIn <= buyInLow.max) ||
        (self.buyInMid && item.buyIn >= buyInMid.min && item.buyIn <= buyInMid.max) ||
        (self.buyInHigh && item.buyIn >= buyInHigh.min)
      )
    },

    getGameTypeFilteredResult: (item) => {
      return (self.holdem && item.gameId === GAME_ID.HOLD_EM) || (self.plo && [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(item.gameId))
    },

    // getCategoryShowCompleted: (item) => {
    //   return self.categoryShowCompleted && [TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.STARTED].includes(item.status)
    // },

  })).views(self => ({
    filter: (list) => {
      const { holdem, plo, buyInLow, buyInMid, buyInHigh, turbo, satellites } = self
      const isBuyInSelected = buyInLow || buyInMid || buyInHigh

      if (!isBuyInSelected && !turbo && !satellites && !holdem && !plo) {

        return list

      } else {

        return list.filter(item => {

          let isAllowed = true

          // if (satellites) {
          //   isAllowed = isAllowed && self.getSetellitesFilteredResult(item)
          // }

          if (isBuyInSelected) {
            isAllowed = isAllowed && self.getBuyInFilteredResult(item)
          }

          // if (turbo) {
          //   isAllowed = isAllowed && self.getTurboTypeFilterResult(item)
          // }

          if (holdem || plo) {
            isAllowed = isAllowed && self.getGameTypeFilteredResult(item)
          }

          return isAllowed
        })
      }
    },
    get isBuyInFilterEnabled() {
      return self.buyInLow || self.buyInMid || self.buyInHigh
    },
    get buyInCounter() {
      let counter = 0
      self.buyInLow && counter++
      self.buyInMid && counter++
      self.buyInHigh && counter++
      return counter
    },
  }))

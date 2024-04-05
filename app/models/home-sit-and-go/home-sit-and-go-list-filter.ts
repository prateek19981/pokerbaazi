import { types } from 'mobx-state-tree'
import { GAME_ID } from '@constants'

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

const filterActions = (self) => ({

  resetFilter: () => {
    Object.assign(self, defaultFilterValues)
  },

  applyFilter: (filter) => {
    Object.assign(self, filter)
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
  }
})

const filterViews = (self) => ({
  filter: (list) => {
    const { holdem, plo, buyInLow, buyInMid, buyInHigh, turbo, satellites } = self
    const isBuyInSelected = buyInLow || buyInMid || buyInHigh

    if (!isBuyInSelected && !turbo && !satellites && !holdem && !plo) {

      return list

    } else {

      return list.filter(item => {

        let isAllowed = true

        if (isBuyInSelected) {
          isAllowed = isAllowed && self.getBuyInFilteredResult(item)
        }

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

  get numberOfFilters() {
    let counter = 0
    self.holdem && counter++
    self.plo && counter++
    self.buyInLow && counter++
    self.buyInMid && counter++
    self.buyInHigh && counter++
    self.turbo && counter++
    self.satellites && counter++
    return counter
  }

})

export const FilterDetail = types.model('FilterDetail')
  .actions(filterActions)
  .views(filterViews)
  .props({
    holdem: false,
    plo: false,
    buyInLow: false,
    buyInMid: false,
    buyInHigh: false,
    turbo: false,
    satellites: false,
  })

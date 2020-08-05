import { Instance, types } from 'mobx-state-tree'
import merge from 'lodash/merge'

export const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

const lowBlinds = { small: 5, big: 10 }
const midLowerBlinds = { small: 10, big: 20 }
const midUpperBlinds = { small: 100, big: 200 }
const highBlinds = { small: 200, big: 400 }

export const defaultFilterValues = {
  sortBy: 'Players: High to Low',
  gameType: { texas: false, plo: false, counter: 0 },
  blinds: { low: false, mid: false, high: false, counter: 0 },
  buyIn: { low: false, mid: false, high: false, counter: 0 },
  buyInRange: { minBuyIn: 0, maxBuyIn: 300, counter: 0 },
  totalFilterCount: 0,
}

/**
 * Cash games group filter model.
 */
export const CashGamesGroupFilterModel = types
  .model('CashGamesGroupFilter', {
    sortBy: types.optional(
      types.enumeration('sortBy', [
        'Players: High to Low',
        'Players: Low to High',
        'Stakes: High to Low',
        'Stakes: Low to High',
      ]),
      'Players: High to Low'
    ),
    gameType: types.model('gameType', {
      texas: false,
      plo: false,
      counter: 0,
    }),
    blinds: types.model('blinds', {
      low: false,
      mid: false,
      high: false,
      counter: 0,
    }),
    buyIn: types.model('buyIn', {
      low: false,
      mid: false,
      high: false,
      counter: 0,
    }),
    buyInRange: types.model('buyInRange', {
      minBuyIn: 0,
      maxBuyIn: 10,
      counter: 0,
    }),
  })
  .views(self => ({
    getCurrentGameTypeState(title) {
      return self.gameType[title.toLowerCase()]
    },
    getCurrentBlindsState(title) {
      return self.blinds[title.toLowerCase()]
    },
    getCurrentBuyInState(title) {
      return self.buyIn[title.toLowerCase()]
    },
    getCurrentBuyInRangeState(title) {
      return self.buyInRange[title.toLowerCase()]
    },
    getCounter(identifier) {
      if (identifier === 'gameType') {
        let counter = 0
        self.gameType.texas && counter++
        self.gameType.plo && counter++
        return counter
      } else if (identifier === 'blinds') {
        let counter = 0
        self.blinds.low && counter++
        self.blinds.mid && counter++
        self.blinds.high && counter++
        return counter
      } else if (identifier === 'buyIn') {
        let counter = 0
        self.buyIn.low && counter++
        self.buyIn.mid && counter++
        self.buyIn.high && counter++
        return counter
      } else {
        return 0
      }
    },
  }))
  .actions(self => {
    const setFilter = (identifier, key, value) => {
      if (identifier === 'sortBy') {
        self.sortBy = key
      } else {
        if (identifier === 'gameType') {
          self.gameType[key.toLowerCase()] = value
          self.gameType.counter = self.getCounter(identifier)
        } else if (identifier === 'blinds') {
          self.blinds[key.toLowerCase()] = value
          self.blinds.counter = self.getCounter(identifier)
        } else {
          self.buyIn[key.toLowerCase()] = value
          self.buyIn.counter = self.getCounter(identifier)
        }
      }
    }

    function resetFilter() {
      merge(self, defaultFilterValues)
    }

    function applyFilter(filter) {
      merge(self, filter)
    }

    function setBuyInRange(minBuyIn, maxBuyIn) {
      self.buyInRange.minBuyIn = minBuyIn
      self.buyInRange.maxBuyIn = maxBuyIn
    }

    return { setFilter, resetFilter, applyFilter, setBuyInRange }
  })
  .views(self => ({
    getBuyInRangeFilteredResult(item) {
      return self.buyInRange.minBuyIn <= item.minBuyIn && self.buyInRange.maxBuyIn >= item.minBuyIn
    },
    get totalFilterCount() {
      return self.gameType.counter + self.blinds.counter + self.buyIn.counter
    },
    getBlindsFilteredResult(item) {
      if (!self.blinds.low && !self.blinds.mid && !self.blinds.high) {
        return true
      }
      return (
        (self.blinds.low && item.smallBlind <= lowBlinds.small && item.bigBlind <= lowBlinds.big) ||
        (self.blinds.mid &&
          item.smallBlind >= midLowerBlinds.small &&
          item.smallBlind <= midUpperBlinds.small &&
          item.bigBlind <= midUpperBlinds.big &&
          item.bigBlind >= midLowerBlinds.big) ||
        (self.blinds.high && item.smallBlind >= highBlinds.small && item.bigBlind >= highBlinds.big)
      )
    },

    sortList(filteredArray) {
      if (self.sortBy === 'Players: Low to High') {
        return filteredArray.sort((a, b) => a.playersCount - b.playersCount)
      } else if (self.sortBy === 'Players: High to Low') {
        return filteredArray.sort((a, b) => b.playersCount - a.playersCount)
      } else if (self.sortBy === 'Stakes: Low to High') {
        return filteredArray.sort((a, b) => a.minBuyIn - b.minBuyIn)
      } else if (self.sortBy === 'Stakes: High to Low') {
        return filteredArray.sort((a, b) => b.minBuyIn - a.minBuyIn)
      }
    },

    getGameTypeFilteredResult(item) {
      return (
        (!self.gameType.plo && !self.gameType.texas) ||
        (self.gameType.texas && item.gameId === 1) ||
        (self.gameType.texas && item.gameId === 18) ||
        (self.gameType.plo && item.gameId === 17) ||
        (self.gameType.plo && item.gameId === 2)
      )
    },
  }))

type CashGamesFilterModelType = Instance<typeof CashGamesGroupFilterModel>

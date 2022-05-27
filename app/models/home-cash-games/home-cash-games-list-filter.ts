import { types } from 'mobx-state-tree'
import { GAME_LIST_TYPE } from '@constants'

export const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

const lowBlinds = { small: 5, big: 10 }
const midLowerBlinds = { small: 10, big: 20 }
const midUpperBlinds = { small: 100, big: 200 }
const highBlinds = { small: 200, big: 400 }

export enum SortByEnum {
  PLAYERS_HIGH_TO_LOW = 'Players: High to Low',
  PLAYERS_LOW_TO_HIGH = 'Players: Low to High',
  STAKES_HIGH_TO_LOW = 'Stakes: High to Low',
  STAKES_LOW_TO_HIGH = 'Stakes: Low to High',
}

export const defaultFilterValues = {
  listType: 'cashGame',
  sortBy: SortByEnum.PLAYERS_HIGH_TO_LOW,
  gameTypeTexas: false,
  gameTypePlo: false,
  flash: false,
  vip: false,
  blindsLow: false,
  blindsMid: false,
  blindsHigh: false,
  totalFilterCount: 0,
}

export const HomeCashGamesListFilterModel = types
  .model('CashGamesGroupFilter', {
    listType: types.string,
    sortBy: types.enumeration<SortByEnum>(Object.values(SortByEnum)),
    gameTypeTexas: false,
    gameTypePlo: false,
    vip: false,
    blindsLow: false,
    blindsMid: false,
    flash: false,
    blindsHigh: false,
    minBuyIn: 0,
    maxBuyIn: 300000,
    totalFilterCount: types.integer,
  })
  .views(self => ({
    getGameListTypeResult(item) {
      return self.listType === item.listType || GAME_LIST_TYPE.ZOOM_GAME === item.listType
    },

    get gameTypeCounter () {
      let counter = 0
      self.gameTypeTexas && counter++
      self.gameTypePlo && counter++
      self.flash && counter++
      return counter
    },

    get blindsCounter () {
      let counter = 0
      self.blindsLow && counter++
      self.blindsMid && counter++
      self.blindsHigh && counter++
      self.vip && counter++
      return counter
    },

    getBlindsFilteredResult(item) {
      if (!self.blindsLow && !self.blindsMid && !self.blindsHigh) {
        return true
      }

      return (
        (self.blindsLow && item.smallBlind <= lowBlinds.small && item.bigBlind <= lowBlinds.big) ||
        (self.blindsMid &&
          item.smallBlind >= midLowerBlinds.small &&
          item.smallBlind <= midUpperBlinds.small &&
          item.bigBlind <= midUpperBlinds.big &&
          item.bigBlind >= midLowerBlinds.big) ||
        (self.blindsHigh && item.smallBlind >= highBlinds.small && item.bigBlind >= highBlinds.big)
      )
    },

    getVipFilteredResult(item) {
      if (!self.vip) return true
      return !!item.imageUrl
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
        (!self.gameTypePlo && !self.gameTypeTexas) ||
        (self.gameTypeTexas && (item.gameId === 1 || item.gameId === 18)) ||
        (self.gameTypePlo && (item.gameId === 17 || item.gameId === 20 || item.gameId === 2))
      )
    },

  }))
  .views(self => ({
    get numberOfFilters() {
      return self.gameTypeCounter + self.blindsCounter
    },
    filter: (list = [], flashList = []) => {
      return [...flashList, ...list].filter(item => {
        // what is use case of isAllowed?
        let isAllowed = self.getGameListTypeResult(item)
        if (self.listType !== GAME_LIST_TYPE.PRACTICE_GAME) {
          if (isAllowed) isAllowed = self.getBlindsFilteredResult(item)
          if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
          if (isAllowed) isAllowed = self.getVipFilteredResult(item)
          if (isAllowed) isAllowed = !self.flash || item.listType === GAME_LIST_TYPE.ZOOM_GAME
        }
        return isAllowed
      })
    }
  }))
  .actions(self => ({
    setSortBy: (key) => {
      self.sortBy = key
    },

    setListType: (listType) => {
      self.listType = listType
    },

    setBuyInRange: (list) => {
      let maxBuyIn = 50000
      let minBuyIn = 20
      list.forEach(ele => {
        ele.minBuyIn > maxBuyIn && (maxBuyIn = ele.minBuyIn)
        ele.minBuyIn < minBuyIn && (minBuyIn = ele.minBuyIn)
      })
      self.minBuyIn = minBuyIn
      self.maxBuyIn = maxBuyIn
    },

    resetFilter: () => {
      Object.assign(self, defaultFilterValues)
    },

    applyFilter: (filter) => {
      Object.assign(self, filter)
    },
  }))

import { OFC_VARIANTS } from '@constants'
import { types } from 'mobx-state-tree'

const lowBlinds = { pointValue: 10 }
const midLowerBlinds = { pointValue: 11 }
const midUpperBlinds = { pointValue: 99 }
const highBlinds = { pointValue: 100 }

export enum SortByEnum {
  PLAYERS_HIGH_TO_LOW = 'Players: High to Low',
  PLAYERS_LOW_TO_HIGH = 'Players: Low to High',
  STAKES_HIGH_TO_LOW = 'Stakes: High to Low',
  STAKES_LOW_TO_HIGH = 'Stakes: Low to High',
}

export const defaultFilterValues = {
  sortBy: SortByEnum.PLAYERS_HIGH_TO_LOW,
  gameTypeRegular: false,
  gameTypeUltimate: false,
  gameTypeProgressive: false,
  hideFullTables: false,
  blindsLow: false,
  blindsMid: false,
  blindsHigh: false,
  totalFilterCount: 0,
}

export const HomeOpenFaceListFilterModel = types
  .model('OpenFaceGroupFilter', {
    sortBy: types.enumeration<SortByEnum>(Object.values(SortByEnum)),
    gameTypeRegular: false,
    gameTypeUltimate: false,
    gameTypeProgressive: false,
    hideFullTables: false,
    blindsLow: false,
    blindsMid: false,
    blindsHigh: false,
    minBuyIn: 0,
    maxBuyIn: 300000,
    totalFilterCount: types.integer,
  })
  .views(self => ({

    get gameTypeCounter () {
      let counter = 0
      if (self.gameTypeRegular || self.gameTypeUltimate || self.gameTypeProgressive) {
        counter++
      }
      return counter
    },

    get blindsCounter () {
      let counter = 0
      self.blindsLow && counter++
      self.blindsMid && counter++
      self.blindsHigh && counter++
      return counter
    },

    getHideFullTablesFilteredResult: (item) => {
      if (!self.hideFullTables) {
        return true
      }
      return item.playersCount !== item.maxPlayers
    },

    getBlindsFilteredResult(item) {
      if (!self.blindsLow && !self.blindsMid && !self.blindsHigh) {
        return true
      }

      return (
        (self.blindsLow && item.pointValue <= lowBlinds.pointValue) ||
        (self.blindsMid &&
          item.pointValue >= midLowerBlinds.pointValue &&
          item.pointValue <= midUpperBlinds.pointValue
        ) ||
        (self.blindsHigh && item.pointValue >= highBlinds.pointValue)
      )
    },

    sortList(filteredArray) {
      if (self.sortBy === 'Players: Low to High') {
        return filteredArray.sort((a, b) => {
          if (b.playersCount === a.playersCount) {
            if (b.pointValue === a.pointValue) {
              return a.minBuyIn - b.minBuyIn
            }
            return a.pointValue - b.pointValue
          }
          return a.playersCount - b.playersCount
        })
      } else if (self.sortBy === 'Players: High to Low') {
        return filteredArray.sort((a, b) => {
          if (b.playersCount === a.playersCount) {
            if (b.pointValue === a.pointValue) {
              return a.minBuyIn - b.minBuyIn
            }
            return a.pointValue - b.pointValue
          }
          return b.playersCount - a.playersCount
        })
      } else if (self.sortBy === 'Stakes: Low to High') {
        return filteredArray.sort((a, b) => a.minBuyIn - b.minBuyIn)
      } else if (self.sortBy === 'Stakes: High to Low') {
        return filteredArray.sort((a, b) => b.minBuyIn - a.minBuyIn)
      }
    },

    getGameTypeFilteredResult(item) {
      if (self.gameTypeRegular || self.gameTypeUltimate || self.gameTypeProgressive) {
        return (self.gameTypeRegular && item.fantasyGroupId === OFC_VARIANTS.REGULAR) ||
        (self.gameTypeUltimate && item.fantasyGroupId === OFC_VARIANTS.ULTIMATE) ||
        (self.gameTypeProgressive && item.fantasyGroupId === OFC_VARIANTS.PROGRESSIVE)
      } else {
        return true
      }
    },

  }))
  .views(self => ({
    get numberOfFilters() {
      return self.gameTypeCounter + self.blindsCounter
    },
    filter: (list = []) => {
      return list.filter(item => {
        let isAllowed = self.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.getHideFullTablesFilteredResult(item)
        return isAllowed
      })
    }
  }))

  .actions(self => ({
    setSortBy: (key) => {
      self.sortBy = key
    },

    setBuyInRange: (list) => {
      let maxBuyIn = 50000
      let minBuyIn = 20
      // eslint-disable-next-line array-callback-return
      list.map((ele) => {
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

import { OFC_VARIANTS } from '@constants'
import { types } from 'mobx-state-tree'

const lowBlinds = { pointValue: 10 }
const midLowerBlinds = { pointValue: 11 }
const midUpperBlinds = { pointValue: 99 }
const highBlinds = { pointValue: 100 }

export enum OFCSortByEnum {
  RELEVANCE = 'Relevance',
  STAKES_HIGH_TO_LOW = 'Stakes: High to Low',
  STAKES_LOW_TO_HIGH = 'Stakes: Low to High',
}

export const defaultFilterValues = {
  sortBy: OFCSortByEnum.RELEVANCE,
  gameTypeUltimate: false,
  gameTypeProgressive: false,
  hideFullTables: false,
  blindsLow: false,
  blindsMid: false,
  blindsHigh: false,
  totalFilterCount: 0,
}

const playerSortComparator = (a, b) => {

  if (b.playersCount === 0) return -1
  if (a.playersCount === 0) return 1

  if (b.playersCount > a.playersCount) {
    return -1
  } else if (a.playersCount > b.playersCount) {
    return 1
  } else {
    if (b.maxPlayers > a.maxPlayers) {
      return 1
    } else if (a.maxPlayers > b.maxPlayers) {
      return -1
    } else {
      return 0
    }
  }
}

export const HomeOpenFaceListFilterModel = types
  .model('OpenFaceGroupFilter', {
    sortBy: types.enumeration<OFCSortByEnum>(Object.values(OFCSortByEnum)),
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
      if (self.gameTypeUltimate || self.gameTypeProgressive) {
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
      if (self.sortBy === OFCSortByEnum.RELEVANCE) {
        return filteredArray.sort(playerSortComparator)
      } else if (self.sortBy === OFCSortByEnum.STAKES_LOW_TO_HIGH) {
        return filteredArray.sort((a, b) => {
          if (a.pointValue === b.pointValue) {
            return playerSortComparator(a, b)
          }
          return a.pointValue - b.pointValue
        })
      } else if (self.sortBy === OFCSortByEnum.STAKES_HIGH_TO_LOW) {
        return filteredArray.sort((a, b) => {
          if (a.pointValue === b.pointValue) {
            return playerSortComparator(a, b)
          }
          return b.pointValue - a.pointValue
        })
      }
    },

    getGameTypeFilteredResult(item) {
      if (self.gameTypeUltimate || self.gameTypeProgressive) {
        return (
          (self.gameTypeUltimate && item.fantasyGroupId === OFC_VARIANTS.ULTIMATE) ||
          (self.gameTypeProgressive && item.fantasyGroupId === OFC_VARIANTS.PROGRESSIVE)
        )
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

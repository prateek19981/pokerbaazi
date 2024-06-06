import { COIN_TYPE, OFC_VARIANTS } from '@constants'
import { types } from 'mobx-state-tree'

const lowBlinds = { pointValue: 10 }
const midLowerBlinds = { pointValue: 11 }
const midUpperBlinds = { pointValue: 99 }
const highBlinds = { pointValue: 100 }

export enum OFCSortByEnum {
  PLAYERS_HIGH_TO_LOW = 'Players: High To Low',
  PLAYERS_LOW_TO_HIGH = 'Players: Low To High',
  STAKES_HIGH_TO_LOW = 'Stakes: High To Low',
  STAKES_LOW_TO_HIGH = 'Stakes: Low To High',
}

export const defaultFilterValues = {
  sortBy: OFCSortByEnum.PLAYERS_HIGH_TO_LOW,
  gameTypeUltimate: false,
  gameTypeProgressive: false,
  blindsLow: false,
  blindsMid: false,
  blindsHigh: false,
  vip: false,
  totalFilterCount: 0,
}

export const HomeOpenFaceListFilterModel = types
  .model('OpenFaceGroupFilter', {
    sortBy: types.enumeration<OFCSortByEnum>(Object.values(OFCSortByEnum)),
    gameTypeUltimate: false,
    gameTypeProgressive: false,
    blindsLow: false,
    blindsMid: false,
    blindsHigh: false,
    vip: false,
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
      self.vip && counter++
      return counter
    },

    getBlindsFilteredResult(item) {
      if (!self.blindsLow && !self.blindsMid && !self.blindsHigh && !self.vip) {
        return true
      }

      return (
        (self.blindsLow && item.pointValue <= lowBlinds.pointValue) ||
        (self.blindsMid &&
          item.pointValue >= midLowerBlinds.pointValue &&
          item.pointValue <= midUpperBlinds.pointValue
        ) ||
        (self.blindsHigh && item.pointValue >= highBlinds.pointValue) ||
        (self.vip && !!item.imageUrl)
      )
    },

    sortList(filteredArray: OFCGameGroupType[]) {
      if (self.sortBy === OFCSortByEnum.PLAYERS_LOW_TO_HIGH) {
        return filteredArray.sort((a, b) => {
          if (a.playersCount === b.playersCount) {
            return a.pointValue - b.pointValue
          }
          return a.playersCount - b.playersCount
        })
      } else if (self.sortBy === OFCSortByEnum.PLAYERS_HIGH_TO_LOW) {
        return filteredArray.sort((a, b) => {
          if (a.playersCount === b.playersCount) {
            return a.pointValue - b.pointValue
          }
          return b.playersCount - a.playersCount
        })
      } else if (self.sortBy === OFCSortByEnum.STAKES_LOW_TO_HIGH) {
        return filteredArray.sort((a, b) => {
          if (a.pointValue === b.pointValue) {
            return a.minBuyIn - b.minBuyIn
          }
          return a.pointValue - b.pointValue
        })
      } else if (self.sortBy === OFCSortByEnum.STAKES_HIGH_TO_LOW) {
        return filteredArray.sort((a, b) => {
          if (a.pointValue === b.pointValue) {
            return b.minBuyIn - a.minBuyIn
          }
          return b.pointValue - a.pointValue
        })
      } else {
        return filteredArray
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
    filter: (list: OFCGameGroupType[] = []): OFCGameGroupType[] => {
      return list.filter(item => {
        let isAllowed = item.coinType === COIN_TYPE.CASH
        if (isAllowed) isAllowed = self.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
        return isAllowed
      })
    }
  }))

  .actions(self => ({
    setSortBy: (key) => {
      self.sortBy = key
    },
    resetFilter: () => {
      Object.assign(self, defaultFilterValues)
    },
    applyFilter: (filter) => {
      Object.assign(self, filter)
    },
  }))

import { types } from 'mobx-state-tree'

const filterConfig = [
  { key: 'gameTypeTexas', title: 'Texas' },
  { key: 'gameTypePlo', title: 'PLO' },
  { key: 'blindsMicro', title: 'Micro' },
  { key: 'blindsLow', title: 'Low' },
  { key: 'blindsMid', title: 'Mid' },
  { key: 'blindsHigh', title: 'High' },
]

const GAME_TYPE = {
  TEXAS: 'texas',
  PLO: 'plo'
}

const STAKE_TYPE = {
  MICRO: 'micro',
  LOW: 'low',
  MID: 'mid',
  HIGH: 'high',
}

const STAKE_SORTING_VALUE = {
  'micro': 1,
  'low': 2,
  'mid': 3,
  'high': 4,
}

const sortComparator = (item1, item2) => {
  if (item1?.isActive !== item2?.isActive) {
    return item1.isActive ? -1 : 1
  } else if (item1.isActive) {
    let difference = 0

    if ('score' in item2.userData) {
      difference = item2.userData.score - item1.userData.score
    } else if ('coins' in item2.userData) {
      difference = item2.userData.coins - item1.userData.coins
    }

    if (!difference) {
      difference = STAKE_SORTING_VALUE[item1.stakesGroup] - STAKE_SORTING_VALUE[item2.stakesGroup]
    }
    return difference
  }
  return 0
}

export const LeaderboardListFilterModel = types
  .model('CashGamesGroupFilter')
  .volatile(() => ({
    filterData: {
      gameTypeTexas: false,
      gameTypePlo: false,
      blindsMicro: false,
      blindsLow: false,
      blindsMid: false,
      blindsHigh: false,
      promotionType: '',
      activeIndex: 0,
    }
  }))
  .views(self => ({

    get filters() {
      return filterConfig.map(item => ({ ...item, selected: self.filterData[item.key] }))
    },

    getBlindsFilteredResult(item) {
      if (!self.filterData.blindsMicro && !self.filterData.blindsLow && !self.filterData.blindsMid && !self.filterData.blindsHigh) {
        return true
      }

      return (
        (self.filterData.blindsMicro && item.stakesGroup === STAKE_TYPE.MICRO) ||
        (self.filterData.blindsLow && item.stakesGroup === STAKE_TYPE.LOW) ||
        (self.filterData.blindsMid && item.stakesGroup === STAKE_TYPE.MID) ||
        (self.filterData.blindsHigh && item.stakesGroup === STAKE_TYPE.HIGH)
      )

    },

    getGameTypeFilteredResult(item) {
      if (!self.filterData.gameTypeTexas && !self.filterData.gameTypePlo) {
        return true
      }
      return (
        (self.filterData.gameTypeTexas && item.gameType === GAME_TYPE.TEXAS) ||
        (self.filterData.gameTypePlo && item.gameType === GAME_TYPE.PLO)
      )
    },

  }))
  .views(self => ({
    filter: (data:any = []) => {
      const promotion = data[self.filterData.activeIndex]
      if (promotion?.leaderboardGroup?.length) {
        return promotion.leaderboardGroup.filter(item => {
          let isAllowed = true
          if (isAllowed) isAllowed = self.getBlindsFilteredResult(item)
          if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
          return isAllowed
        }).sort(sortComparator)
      }
      return []
    }
  }))
  .actions(self => ({

    applyFilter: (selectedFilter) => {
      const updatedFilterData:any = { ...self.filterData }

      if (selectedFilter.key === 'gameTypePlo') updatedFilterData.gameTypeTexas = false
      else if (selectedFilter.key === 'gameTypeTexas') updatedFilterData.gameTypePlo = false
      updatedFilterData[selectedFilter.key] = !updatedFilterData[selectedFilter.key]

      self.filterData = updatedFilterData
    },

    updateSelectedPromotion: (activeIndex, promotionType) => {
      if (self.filterData.activeIndex !== activeIndex) {
        self.filterData = { ...self.filterData, promotionType, activeIndex }
      }
    },

    clearFilters: () => {
      self.filterData = {
        gameTypeTexas: false,
        gameTypePlo: false,
        blindsMicro: false,
        blindsLow: false,
        blindsMid: false,
        blindsHigh: false,
        promotionType: '',
        activeIndex: 0,
      }
    }
  }))

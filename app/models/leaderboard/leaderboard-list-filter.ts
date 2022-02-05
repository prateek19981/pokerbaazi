import { types } from 'mobx-state-tree'

const filterConfig = [
  { key: 'gameTypeTexas', title: 'Texas Hold\'em' },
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

const sortComparator = (item1, item2) => {
  if (item1?.isActive !== item2?.isActive) {
    return item1.isActive ? -1 : 1
  } else if (item1.isActive) {
    if (!item2.userData?.rank) return -1
    if (!item1.userData?.rank) return 1
    return item2.userData?.rank - item1.userData?.rank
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
    filter: (list = []) => {
      return list.filter(item => {
        let isAllowed = true
        if (isAllowed) isAllowed = self.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
        return isAllowed
      }).sort(sortComparator)
    }
  }))
  .actions(self => ({

    applyFilter: (selectedFilter) => {

      const updatedFilterData:any = { ...self.filterData }

      if (selectedFilter.key === 'gameTypePlo') updatedFilterData.gameTypeTexas = false
      else if (selectedFilter.key === 'gameTypeTexas') updatedFilterData.gameTypePlo = false
      updatedFilterData[selectedFilter.key] = !updatedFilterData[selectedFilter.key]

      self.filterData = updatedFilterData
    }
  }))

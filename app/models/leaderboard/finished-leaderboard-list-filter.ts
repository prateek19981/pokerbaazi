import { types } from 'mobx-state-tree'

const filterConfig = [
  { key: 'recentlyFinished', title: 'Recently Finished' },
  { key: 'winningHighToLow', title: 'High to Low' },
  { key: 'gameTypeTexas', title: 'Texas Hold\'em' },
  { key: 'gameTypePlo', title: 'PLO' },
]

const GAME_TYPE = {
  TEXAS: 'texas',
  PLO: 'plo'
}

export const FinishedLeaderboardListFilterModel = types
  .model('CashGamesGroupFilter')
  .volatile(() => ({
    filterData: {
      recentlyFinished: false,
      winningHighToLow: false,
      gameTypePlo: false,
      gameTypeTexas: false,
    }
  }))
  .views(self => ({

    get filters() {
      return filterConfig.map(item => ({ ...item, selected: self.filterData[item.key] }))
    },

    sortComparator: (item1, item2) => {

      let difference = 0

      if (self.filterData.recentlyFinished) {
        difference = +new Date(item2.endDate) - +new Date(item1.endDate)
      }

      if (difference === 0 && self.filterData.winningHighToLow) {
        difference = item2.winnings - item1.winnings
      }

      return difference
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
      const filteredList = list.filter(item => {
        let isAllowed = true
        if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
        return isAllowed
      })

      if (self.filterData.recentlyFinished || self.filterData.winningHighToLow) {
        return filteredList.sort(self.sortComparator)
      } else {
        return filteredList
      }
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

    clearFilters: () => {
      self.filterData = {
        recentlyFinished: false,
        winningHighToLow: false,
        gameTypeTexas: false,
        gameTypePlo: false
      }
    }
  }))

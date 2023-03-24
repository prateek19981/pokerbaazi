import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import { types } from 'mobx-state-tree'

// const filterConfig = [
//   { key: 'gameTypeTexas', title: 'Texas' },
//   { key: 'gameTypePlo', title: 'PLO' },
//   { key: 'blindsMicro', title: 'Micro' },
//   { key: 'blindsLow', title: 'Low' },
//   { key: 'blindsMid', title: 'Mid' },
//   { key: 'blindsHigh', title: 'High' },
// ]

const filterConfig = [
  { key: 'all', title: 'All', start: 0, end: 24 },
  { key: 'timeSlot1', title: '12AM-6AM', start: 0, end: 6 },
  { key: 'timeSlot2', title: '6AM-12PM', start: 6, end: 12 },
  { key: 'timeSlot3', title: '12PM-6PM', start: 12, end: 18 },
  { key: 'timeSlot4', title: '6PM-12AM', start: 18, end: 24 },
]

const GAME_TYPE = {
  TEXAS: 'texas',
  PLO: 'plo',
}

const STAKE_TYPE = {
  MICRO: 'micro',
  LOW: 'low',
  MID: 'mid',
  HIGH: 'high',
}

const STAKE_SORTING_VALUE = {
  micro: 1,
  low: 2,
  mid: 3,
  high: 4,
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
      all: true,
      timeSlot1: false,
      timeSlot2: false,
      timeSlot3: false,
      timeSlot4: false,
      promotionType: '',
      activeIndex: 0,
      current: false,
      recent: false,
      most: false,
      stakes: {}
    },
  }))
  .views((self) => ({
    get filters() {
      return filterConfig.map((item) => ({ ...item, selected: self.filterData[item.key] }))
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

    getTimebasedResult(item, slots) {
      const startTime = parseInt(item.startTime.substring(0, 2))
      const endTime = parseInt(item.endTime.substring(0, 2))

      return slots.some((element) => {
        return startTime >= element.start && endTime <= element.end
      })
    },
  }))
  .views((self) => ({
    filter: (data: any = []) => {
      const promotion = data[self.filterData.activeIndex]

      if (promotion?.leaderboardGroup?.length) {
        const slots = filterConfig.filter((item) => {
          return self.filterData[item.key]
        })
        return promotion.leaderboardGroup
          .filter((item) => {
            let isAllowed = true
            if (isAllowed) isAllowed = self.getBlindsFilteredResult(item)
            if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
            if (isAllowed && self.filterData.all) return true
            if (isAllowed) isAllowed = self.getTimebasedResult(item, slots)
            return isAllowed
          })
          .sort(sortComparator)
      }
      return []
    },
    filterStakes: (data: any = []) => {
      const stakes = {}
      let length = 0
      const promotion = data[self.filterData.activeIndex]
      if (promotion?.leaderboardGroup?.length) {
        promotion.leaderboardGroup.forEach(item => {
          if (!stakes[item.stakesGroup]) {
            stakes[item.stakesGroup] = true
            length++
          }
        })
      }
      return stakes
    },
    filterPromotions: (data: any = []) => {
      const gameType = self.filterData.gameTypeTexas ? GAME_TYPE.TEXAS : GAME_TYPE.PLO
      const result = data.filter(item => {
        return item.leaderboardGroup.some(element => element.gameType === gameType)
      })
      return result
    },
    filterLeaderboards: (data: any = []) => {
      const promotion = data[self.filterData.activeIndex]

      if (promotion?.leaderboardGroup?.length) {
        const slots = filterConfig.filter((item) => {
          return self.filterData[item.key]
        })
        return promotion.leaderboardGroup
          .filter((item) => {
            let isAllowed = true
            if (isAllowed) isAllowed = self.getBlindsFilteredResult(item)
            if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
            if (isAllowed && self.filterData.all) return true
            return isAllowed
          })
          .sort(sortComparator)
      }
      return []
    },
    filterLeaderboardRankTimeFilters: (data: any) => {
      const slots = {}
      const timerItems = []
      data.forEach(element => {
        const key = element.startTime + '-' + element.endTime
        if (!slots[key]) {
          slots[key] = true
          const label = `${formatDate(element.startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)} to ${formatDate(
          element.endTime,
          DATE_FORMAT.h_mm_A,
          DATE_FORMAT.HH_mm_ss,
        )}`
          timerItems.push({ value: element.startTime, label })
        }
      })
      return timerItems
    },
  }))
  .actions((self) => ({
    applyFilter: (selectedFilter) => {
      self.filterData = { ...selectedFilter }
    },
    applyFilters: (selectedFilter) => {
      console.log("OPPPPPPPPPP")
      const updatedFilterData:any = { ...self.filterData }

      if (selectedFilter.key !== 'all') {
        updatedFilterData.all = false
      } else if (selectedFilter.key === 'all') {
        updatedFilterData.timeSlot1 = false
        updatedFilterData.timeSlot2 = false
        updatedFilterData.timeSlot3 = false
        updatedFilterData.timeSlot4 = false
      }
      updatedFilterData[selectedFilter.key] = !updatedFilterData[selectedFilter.key]

      if (!updatedFilterData.timeSlot1 && !updatedFilterData.timeSlot2 && !updatedFilterData.timeSlot3 && !updatedFilterData.timeSlot4) {
        updatedFilterData.all = true
      }
      self.filterData = updatedFilterData
    },
    updateSelectedPromotion: (activeIndex, promotionType) => {
      if (self.filterData.activeIndex !== activeIndex) {
        self.filterData = { ...self.filterData, promotionType, activeIndex }
      }
    },
    clearStakeFilters: () => {
      self.filterData = {
        ...self.filterData,
        blindsMicro: false,
        blindsLow: false,
        blindsMid: false,
        blindsHigh: false,
      }
    },
    clearTimeFilters: () => {
      self.filterData = {
        ...self.filterData,
        all: true,
        timeSlot1: false,
        timeSlot2: false,
        timeSlot3: false,
        timeSlot4: false,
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
        all: true,
        timeSlot1: false,
        timeSlot2: false,
        timeSlot3: false,
        timeSlot4: false,
        promotionType: '',
        activeIndex: 0,
        current: false,
        recent: false,
        most: false,
        stakes: {}
      }
    },
  }))

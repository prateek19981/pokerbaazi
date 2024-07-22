import { types } from 'mobx-state-tree'
import { checkUpcomingTourney } from '@baazi-games/js-common-utils'
import { TOURNEY_LIST_STATUS, TOURNEY_VARIANT } from '@constants'

export const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

const buyInLow = { min: 0, max: 100 }
const buyInMid = { min: 100, max: 1000 }
const buyInHigh = { min: 1000 }

export enum SortByEnum {
  TIME_ASCENDING = 'Time: Ascending',
  TIME_DESCENDING = 'Time: Descending',
  BUY_IN_LOW_TO_HIGH = 'BuyIn: Low to High',
  BUY_IN_HIGH_TO_LOW = 'BuyIn: High to Low',
  PRIZE_HIGH_TO_LOW = 'Prize: High to Low',
}

interface BuyInInterface {
  low: boolean
  mid: boolean
  high: boolean
  counter: number
}

export const BuyIn: BuyInInterface = {
  low: true,
  mid: true,
  high: true,
  counter: 0,
}

export const category = {
  lateRegistration: { label: 'Last Registration', defaultValue: false },
  upcoming: { label: 'Last Registration', defaultValue: false },
  started: { label: 'Last Registration', defaultValue: false },
  finished: { label: 'Last Registration', defaultValue: false },
  hideSatellites: { label: 'Last Registration', defaultValue: false },
}

export const defaultFilterValues = {
  sortBy: SortByEnum.TIME_ASCENDING,
  gameTypeTexas: false,
  gameTypePlo: false,
  minBuyIn: 0,
  maxBuyIn: 300000,

  formatAll: false,
  formatFreezeOut: false,
  formatReEntry: false,
  formatReBuyAddOn: false,
  formatTimeBomb: false,
  formatMultiFlight: false,
  formatKnockOut: false,
  formatWinTheButtons: false,
  formatLiveTournaments: false,

  categoryFeatured: false,
  categoryUpcoming: false,
  categoryHideSatellites: false,
  categoryStarted: false,
  categoryFinished: false,
  buyInLow: false,
  buyInMid: false,
  buyInHigh: false,
  searchText: '',

  totalFilterCount: 0,
}

/**
 * Cash games group filter model.
 */
export const HomeTourneyFilterModel = types
  .model('TourneyFilter')
  .props({
    sortBy: types.enumeration<SortByEnum>(Object.values(SortByEnum)),
    gameTypeTexas: false,
    gameTypePlo: false,

    minBuyIn: 0,
    maxBuyIn: 300000,
    formatAll: false,
    formatFreezeOut: false,
    formatReEntry: false,
    formatReBuyAddOn: false,
    formatTimeBomb: false,
    formatMultiFlight: false,
    formatKnockOut: false,
    formatWinTheButtons: false,
    formatLiveTournaments: false,

    categoryFeatured: false,
    categoryUpcoming: false,
    categoryHideSatellites: false,
    categoryStarted: false,
    categoryFinished: false,
    buyInLow: false,
    buyInMid: false,
    buyInHigh: false,
    searchText: '',

    totalFilterCount: 0,
  })
  .views((self) => ({
    get isGameTypeFilterEnabled() {
      return self.gameTypeTexas || self.gameTypePlo
    },
    get isFormatFilterEnabled() {
      return (
        !self.formatAll &&
        (self.formatFreezeOut ||
          self.formatReEntry ||
          self.formatReBuyAddOn ||
          self.formatTimeBomb ||
          self.formatMultiFlight ||
          self.formatKnockOut ||
          self.formatWinTheButtons)
      )
    },
    get isCategoryFilterEnabled() {
      return self.categoryUpcoming || self.categoryStarted || self.categoryFinished
    },
    get isFeaturedFilterEnabled() {
      return self.categoryFeatured
    },
    get isHideSatellitesFilterEnabled() {
      return self.categoryHideSatellites
    },
    get isBuyInFilterEnabled() {
      return self.buyInLow || self.buyInMid || self.buyInHigh
    },
    get buyInCounter() {
      let counter = 0
      self.buyInLow && counter++
      self.buyInMid && counter++
      self.buyInHigh && counter++
      return counter
    },
    getBuyInFilteredResult(item) {
      if (!self.buyInLow && !self.buyInMid && !self.buyInHigh) {
        return true
      }
      return (
        (self.buyInLow && item.buyIn >= buyInLow.min && item.buyIn <= buyInLow.max) ||
        (self.buyInMid && item.buyIn >= buyInMid.min && item.buyIn <= buyInMid.max) ||
        (self.buyInHigh && item.buyIn >= buyInHigh.min) ||
        (item.status === TOURNEY_LIST_STATUS.HIGHLIGHTS)
      )
    },
    getSearchFilteredResult(item) {
      if (!item.tourneyName) return true
      return self.searchText !== '' && item.tourneyName.toLowerCase().includes(self.searchText.toLowerCase())
    },
    get isSearchFilterEnabled() {
      return self.searchText !== ''
    },
  }))
  .views((self) => ({
    getFormatFilteredResult(item) {
      return (
        (self.formatFreezeOut && !item.isRebuy) ||
        (self.formatReEntry && !item.isAddon) ||
        (self.formatReBuyAddOn && item.isRebuy && item.isAddon) ||
        (self.formatTimeBomb && item.timerTournament && !item.parentTournamentId) ||
        (self.formatMultiFlight && item.multiDayType === 2) ||
        (self.formatKnockOut && item.bountyTournament) ||
        (self.formatWinTheButtons && item.winTheButtons) ||
        (item.status === TOURNEY_LIST_STATUS.HIGHLIGHTS)
      )
    },

    getCategoryFilteredResult(item) {
      const isCategorySelected = self.categoryUpcoming || self.categoryStarted || self.categoryFinished
      return (
        (!isCategorySelected ||
          (self.categoryUpcoming && checkUpcomingTourney(item)) ||
          (self.categoryStarted && item.status === TOURNEY_LIST_STATUS.STARTED) ||
          (self.categoryFinished && item.status === TOURNEY_LIST_STATUS.FINISHED) ||
          (item.status === TOURNEY_LIST_STATUS.HIGHLIGHTS)
        )
      )
    },

    getFeaturedFilteredResult(item) {
      if (self.categoryFeatured) {
        return item.featured || (item.status === TOURNEY_LIST_STATUS.HIGHLIGHTS)
      }
      return true
    },

    getHideSatellitesFilteredResult(item) {
      if (self.categoryHideSatellites) {
        return !item.isSatellite
      }
      return true
    },

    getGameTypeFilteredResult(item) {
      return (
        (!self.gameTypePlo && !self.gameTypeTexas) ||
        (self.gameTypeTexas && item.gameId === 1) ||
        (self.gameTypeTexas && item.gameId === 18) ||
        (self.gameTypePlo && item.gameId === 17) ||
        (self.gameTypePlo && item.gameId === 2) ||
        (item.status === TOURNEY_LIST_STATUS.HIGHLIGHTS)
      )
    },
    get gameTypeCounter() {
      let counter = 0
      self.gameTypeTexas && counter++
      self.gameTypePlo && counter++
      return counter
    },
    get formatCounter() {
      let counter = 0
      self.formatAll && counter++
      self.formatFreezeOut && counter++
      self.formatReEntry && counter++
      self.formatReBuyAddOn && counter++
      self.formatTimeBomb && counter++
      self.formatMultiFlight && counter++
      self.formatKnockOut && counter++
      self.formatWinTheButtons && counter++
      self.formatLiveTournaments && counter++
      return counter
    },
    get categoryCounter() {
      let counter = 0
      self.categoryFeatured && counter++
      self.categoryUpcoming && counter++
      self.categoryStarted && counter++
      self.categoryFinished && counter++
      self.categoryHideSatellites && counter++
      return counter
    },
  }))
  .views((self) => ({
    get numberOfFilters() {
      return self.gameTypeCounter + self.formatCounter + self.categoryCounter + self.buyInCounter
    },
    sortList(filteredArray) {
      if (self.sortBy === 'Time: Ascending') {
        return filteredArray.sort((a, b) => a.startTime - b.startTime)
      } else if (self.sortBy === 'Time: Descending') {
        return filteredArray.sort((a, b) => b.startTime - a.startTime)
      } else if (self.sortBy === 'BuyIn: Low to High') {
        return filteredArray.sort((a, b) => a.buyIn - b.buyIn)
      } else if (self.sortBy === 'BuyIn: High to Low') {
        return filteredArray.sort((a, b) => b.buyIn - a.buyIn)
      } else if (self.sortBy === 'Prize: High to Low') {
        return filteredArray.sort((a, b) => b.winAmount - a.winAmount)
      }
    },
  }))
  .views((self) => ({
    filter: (list = [], type?: number, onlyCompleted = false) => {
      const isGameTypeFilterEnabled = self.isGameTypeFilterEnabled
      const isFormatFilterEnabled = self.isFormatFilterEnabled
      const isCategoryFilterEnabled = self.isCategoryFilterEnabled
      const isFeaturedFilterEnabled = self.isFeaturedFilterEnabled
      const isHideSatellitesFilterEnabled = self.isHideSatellitesFilterEnabled
      const isBuyInFilterEnabled = self.isBuyInFilterEnabled
      const isSearchFilterEnabled = self.isSearchFilterEnabled

      const filteredList = list.filter((item) => {
        let isAllowed = true
        if (isAllowed && onlyCompleted) isAllowed = item.status === TOURNEY_LIST_STATUS.FINISHED
        if (isAllowed && isGameTypeFilterEnabled) isAllowed = self.getGameTypeFilteredResult(item)
        if (isAllowed && isFormatFilterEnabled) isAllowed = self.getFormatFilteredResult(item)
        if (isAllowed && isCategoryFilterEnabled) isAllowed = self.getCategoryFilteredResult(item)
        if (isAllowed && isFeaturedFilterEnabled) isAllowed = self.getFeaturedFilteredResult(item)
        if (isAllowed && isHideSatellitesFilterEnabled) isAllowed = self.getHideSatellitesFilteredResult(item)
        if (isAllowed && isBuyInFilterEnabled) isAllowed = self.getBuyInFilteredResult(item)
        if (isAllowed && isSearchFilterEnabled) isAllowed = self.getSearchFilteredResult(item)
        if (isAllowed && !onlyCompleted && !isSearchFilterEnabled) isAllowed = item.status !== TOURNEY_LIST_STATUS.FINISHED
        return isAllowed
      })
      self.sortList(filteredList)
      return (typeof type === 'undefined' || type === TOURNEY_VARIANT.ALL) ? filteredList : filteredList.filter((item) => item.type?.includes(type))
    },
  }))
  .actions((self) => ({
    resetFilter: () => {
      Object.assign(self, defaultFilterValues)
    },

    applyFilter: (filter) => {
      Object.assign(self, filter)
    },
  }))

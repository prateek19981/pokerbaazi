import { Instance, types } from 'mobx-state-tree'
import { tourneyStatus, tourneyType } from '../constants'
import { checkUpcomingTorney } from '../../utils/date'
import merge from 'lodash/merge'

export const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

const lowBuyIn = 5
const midBuyIn = 10
const highBuyIn = 50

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
const obj = {
  lateRegistration: false,
  upcoming: false,
  started: false,
  finished: false,
  hideSatellites: false,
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
  gameType: { texas: false, plo: false, counter: 0 },
  buyIn: { minBuyIn: 0, maxBuyIn: 300000 },
  format: {
    all: false,
    freezeOut: false,
    reEntry: false,
    reBuyAddOn: false,
    timeBomb: false,
    multiFight: false,
    knockOut: false,
    winTheButtons: false,
    liveTournaments: false,
    counter: 0,
  },
  // category: {
  //   lateRegistration: { label: 'Last Registration', defaultValue: false },
  //   upcoming: { label: 'Last Registration', defaultValue: false },
  //   started: { label: 'Last Registration', defaultValue: false },
  //   finished: { label: 'Last Registration', defaultValue: false },
  //   hideSatellites: { label: 'Last Registration', defaultValue: false },
  //   counter: 0,
  // },
  category: {
    lateRegistration: false,
    upcoming: false,
    started: false,
    finished: false,
    hideSatellites: false,
    counter: 0,
  },
  totalFilterCount: 0,
}

/**
 * Cash games group filter model.
 */
export const HomeTourneysFilterModel = types
  .model('TourneyFilter')
  .props({
    sortBy: types.enumeration<SortByEnum>(Object.values(SortByEnum)),
    gameType: types.model('GameType', {
      texas: false,
      plo: false,
      counter: 0,
    }),
    buyIn: types.model('BuyIn', {
      minBuyIn: 0,
      maxBuyIn: 300000,
    }),
    format: types.model('Format', {
      all: false,
      freezeOut: false,
      reEntry: false,
      reBuyAddOn: false,
      timeBomb: false,
      multiFight: false,
      knockOut: false,
      winTheButtons: false,
      liveTournaments: false,
      counter: 0,
    }),
    // category: types.model(
    //   'category',
    //   Object.keys(category).reduce((acc, ele) => {
    //     acc[ele] = category[ele].defaultValue
    //     return acc
    //   }, {}),
    // ),
    category: types.model('Category', {
      lateRegistration: false,
      upcoming: false,
      started: false,
      finished: false,
      hideSatellites: false,
      counter: 0,
    }),
    totalFilterCount: 0,
  })
  .views(self => ({
    getCurrentGameTypeState(key) {
      return self.gameType[key]
    },

    getCurrentFormatState(key) {
      return self.format[key]
    },

    getCurrentBuyInState(key) {
      return { minBuyIn: self.buyIn.minBuyIn, maxBuyIn: self.buyIn.maxBuyIn }
    },

    getCurrentCategoryState(key) {
      return self.category[key]
    },

    getCounter(identifier) {
      if (identifier === 'gameType') {
        let counter = 0
        self.gameType.texas && counter++
        self.gameType.plo && counter++
        return counter
      } else if (identifier === 'format') {
        let counter = 0
        self.format.all && counter++
        self.format.freezeOut && counter++
        self.format.reEntry && counter++
        self.format.reBuyAddOn && counter++
        self.format.timeBomb && counter++
        self.format.multiFight && counter++
        self.format.knockOut && counter++
        self.format.winTheButtons && counter++
        self.format.liveTournaments && counter++
        return counter
      } else if (identifier === 'category') {
        let counter = 0
        self.category.lateRegistration && counter++
        self.category.upcoming && counter++
        self.category.started && counter++
        self.category.finished && counter++
        self.category.hideSatellites && counter++
        return counter
      } else {
        return 0
      }
    },
    get numberOfFilters() {
      return self.gameType.counter + self.format.counter + self.category.counter
    },

    getFormatFilteredResult(item) {
      if (
        self.format.all ||
        (!self.format.freezeOut &&
          !self.format.reEntry &&
          !self.format.reBuyAddOn &&
          !self.format.timeBomb &&
          !self.format.multiFight &&
          !self.format.knockOut &&
          !self.format.winTheButtons &&
          !self.format.liveTournaments)
      ) {
        return true
      }

      return (
        (self.format.freezeOut && !item.isRebuy) ||
        (self.format.reEntry && item.isRebuy && item.isAddon) ||
        (self.format.reBuyAddOn && item.isRebuy && item.isAddon) ||
        (self.format.timeBomb && item.timerTournament && !item.parentTournamentId) ||
        (self.format.multiFight && item.multiDay === 2) ||
        (self.format.knockOut && item.bountyTournament) ||
        (self.format.winTheButtons && item.winTheButton) ||
        (self.format.liveTournaments && item.activeTournament)
      )
    },

    setBuyInRange(list) {
      let maxBuyIn = 0
      let minBuyIn = Number.MAX_VALUE
      list.map(ele => {
        ele.buyIn > maxBuyIn && (maxBuyIn = ele.buyIn)
        ele.buyIn < minBuyIn && (minBuyIn = ele.buyIn)
      })
      self.buyIn.minBuyIn = minBuyIn
      self.buyIn.maxBuyIn = maxBuyIn
    },

    // getBuyInFilteredResult(item) {
    //   if (!self.buyIn.low && !self.buyIn.mid && !self.buyIn.high) return true
    //
    //   return (
    //     (self.buyIn.low && item.buyIn <= lowBuyIn) ||
    //     (self.buyIn.mid && item.buyIn > lowBuyIn && item.buyIn < highBuyIn) ||
    //     (self.buyIn.high && item.buyIn >= highBuyIn)
    //   )
    // },

    getCategoryFilteredResult(item) {
      if (
        !self.category.lateRegistration &&
        !self.category.upcoming &&
        !self.category.started &&
        !self.category.finished &&
        !self.category.hideSatellites
      ) {
        return true
      }

      return (
        (self.category.lateRegistration && item.status === tourneyStatus.lateRegistration) ||
        (self.category.upcoming && checkUpcomingTorney(item)) ||
        (self.category.started && item.status === tourneyStatus.started) ||
        (self.category.finished && item.status === tourneyStatus.finished) ||
        (self.category.hideSatellites && item.type.includes(tourneyType.satellite))
      )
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

    getGameTypeFilteredResult(item) {
      return (
        (!self.gameType.plo && !self.gameType.texas) ||
        (self.gameType.texas && item.gameType === 1) ||
        (self.gameType.texas && item.gameType === 18) ||
        (self.gameType.plo && item.gameType === 17) ||
        (self.gameType.plo && item.gameType === 2)
      )
    },
  }))
  .actions(self => {
    const setFilter = (identifier, key, value) => {
      if (identifier === 'sortBy') {
        self.sortBy = key
      } else {
        if (identifier === 'gameType') {
          self.gameType[key] = value
          self.gameType.counter = self.getCounter(identifier)
        } else if (identifier === 'format') {
          self.format[key] = value
          self.format.counter = self.getCounter(identifier)
        } else if (identifier === 'category') {
          self.category[key] = value
          self.category.counter = self.getCounter(identifier)
        }
      }
    }

    function resetFilter() {
      merge(self, defaultFilterValues)
    }

    function applyFilter(filter) {
      merge(self, filter)
      self.gameType.counter = self.getCounter('gameType')
      self.format.counter = self.getCounter('format')
      self.category.counter = self.getCounter('category')
    }

    return { setFilter, applyFilter, resetFilter }
  })

type TourneyFilterModelType = Instance<typeof HomeTourneysFilterModel>

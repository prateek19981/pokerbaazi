import { checkUpcomingTourney } from '@baazi-games/js-common-utils'
import { GAME_ID, LOBBY_TYPE, TOURNEY_LIST_STATUS, TOURNEY_LISTING_STATUS } from '@constants'
import { Instance, types } from 'mobx-state-tree'
import { StoreRef } from '../root-store/init-store'

const buyInLow = { min: 0, max: 100 }
const buyInMid = { min: 100, max: 1000 }
const buyInHigh = { min: 1000 }

export enum SortByEnum {
  TIME_ASCENDING = 'Time: Ascending',
  TIME_DESCENDING = 'Time: Descending',
  BUY_IN_LOW_TO_HIGH = 'BuyIn: Low to High',
  BUY_IN_HIGH_TO_LOW = 'BuyIn: High to Low',
  PRIZE_HIGH_TO_LOW = 'Prize: High to Low'
}

export const defaultTourneyFilterValues = {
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
  myTickets: false,
  categoryUpcoming: false,
  categoryHideSatellites: false,
  categoryStarted: false,
  categoryFinished: false,
  buyInLow: false,
  buyInMid: false,
  buyInHigh: false,

  totalFilterCount: 0
}

/**
 * Tournament filter model.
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
    myTickets: false,
    categoryHideSatellites: false,
    categoryStarted: false,
    categoryFinished: false,
    buyInLow: false,
    buyInMid: false,
    buyInHigh: false,

    totalFilterCount: 0
  })
  .volatile(() => ({
    searchText: ''
  }))
  .views((self) => ({
    get isGameTypeFilterEnabled(): boolean {
      return self.gameTypeTexas || self.gameTypePlo
    },
    get isFormatFilterEnabled(): boolean {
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
    get isCategoryFilterEnabled(): boolean {
      return self.categoryUpcoming || self.categoryStarted || self.categoryFinished
    },
    get isFeaturedFilterEnabled(): boolean {
      return self.categoryFeatured
    },

    get isMyTicketsFilterEnabled(): boolean {
      const isEnabled = StoreRef.store?.AppStaticConfigStore.myTicketsConfig?.myTicketsV2Enabled || false
      return self.myTickets && isEnabled
    },
    get isHideSatellitesFilterEnabled(): boolean {
      return self.categoryHideSatellites
    },
    get isBuyInFilterEnabled(): boolean {
      return self.buyInLow || self.buyInMid || self.buyInHigh
    },
    get buyInCounter(): number {
      let counter = 0
      self.buyInLow && counter++
      self.buyInMid && counter++
      self.buyInHigh && counter++
      return counter
    },
    getBuyInFilteredResult(item: TourneyType): boolean {
      if (!self.buyInLow && !self.buyInMid && !self.buyInHigh) {
        return true
      }
      return (
        (self.buyInLow && item.buyIn >= buyInLow.min && item.buyIn <= buyInLow.max) ||
        (self.buyInMid && item.buyIn >= buyInMid.min && item.buyIn <= buyInMid.max) ||
        (self.buyInHigh && item.buyIn >= buyInHigh.min)
      )
    },
    getSearchFilteredResult(item: TourneyType): boolean {
      if (self.searchText === '') {
        return true
      }
      return (
        item.tourneyShortName?.toLowerCase().includes(self.searchText?.toLowerCase()) ||
        item.tourneyName?.toLowerCase().includes(self.searchText?.toLowerCase()) ||
        String(item.tourneyId) === self.searchText
      )
    },
    get isSearchFilterEnabled(): boolean {
      return self.searchText !== ''
    }
  }))
  .views((self) => ({
    getFormatFilteredResult(item: TourneyType): boolean {
      return (
        (self.formatFreezeOut && !item.isRebuy) ||
        (self.formatReEntry && !item.isAddon) ||
        (self.formatReBuyAddOn && item.isRebuy && item.isAddon) ||
        (self.formatTimeBomb && item.timerTournament && !item.parentTournamentId) ||
        (self.formatMultiFlight && item.isMultiDay) ||
        (self.formatKnockOut && item.bountyTournament) ||
        (self.formatWinTheButtons && item.winTheButtons)
      )
    },

    getCategoryFilteredResult(item: TourneyType): boolean {
      const isCategorySelected = self.categoryUpcoming || self.categoryStarted || self.categoryFinished
      return (
        !isCategorySelected ||
        (self.categoryUpcoming && checkUpcomingTourney(item)) ||
        (self.categoryStarted && (item.status === TOURNEY_LIST_STATUS.STARTED || item.status === TOURNEY_LISTING_STATUS.STARTED)) ||
        (self.categoryFinished && (item.status === TOURNEY_LIST_STATUS.FINISHED || item.status === TOURNEY_LISTING_STATUS.FINISHED))
      )
    },

    getFeaturedFilteredResult(item: TourneyType): boolean {
      if (self.categoryFeatured) {
        return item.featured
      }
      return true
    },

    getMyTicketsFilteredResult(item: TourneyType): boolean {
      const allActiveTickets = StoreRef.store?.UserTicketsV2Store?.activeTickets ?? []
      const allEligibleTourneys = allActiveTickets.flatMap(ticket => ticket.eligibleTournaments || [])
      const matchedTourney = allEligibleTourneys.find(t => t.tourneyId === item.tourneyId)

      return Boolean(matchedTourney)
    },

    getHideSatellitesFilteredResult(item: TourneyType): boolean {
      if (self.categoryHideSatellites) {
        return !item.isSatellite
      }
      return true
    },

    getGameTypeFilteredResult(item: TourneyType): boolean {
      return (
        (!self.gameTypePlo && !self.gameTypeTexas) ||
        (self.gameTypeTexas && item.gameId === GAME_ID.HOLD_EM) ||
        (self.gameTypeTexas && item.gameId === GAME_ID.SUPER_HOLD_EM) ||
        (self.gameTypeTexas && item.gameId === GAME_ID.TEXAS_SIX_PLUS) ||
        (self.gameTypePlo && item.gameId === GAME_ID.PLO_4) ||
        (self.gameTypePlo && item.gameId === GAME_ID.PLO_5) ||
        (self.gameTypePlo && item.gameId === GAME_ID.PLO_6)
      )
    },
    get gameTypeCounter(): number {
      let counter = 0
      self.gameTypeTexas && counter++
      self.gameTypePlo && counter++
      return counter
    },
    get formatCounter(): number {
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
    get categoryCounter(): number {
      let counter = 0
      self.categoryFeatured && counter++
      self.categoryUpcoming && counter++
      self.categoryStarted && counter++
      self.categoryFinished && counter++
      self.categoryHideSatellites && counter++
      self.myTickets && counter++
      return counter
    }
  }))
  .views((self) => ({
    get numberOfFilters(): number {
      return self.gameTypeCounter + self.formatCounter + self.categoryCounter + self.buyInCounter
    },
    sortList(filteredArray: TourneyType[], onlyCompleted = false): TourneyType[] {
      if (onlyCompleted || self.sortBy === 'Time: Descending') {
        return filteredArray.sort((a, b) => b.startTime - a.startTime)
      } else if (self.sortBy === 'BuyIn: Low to High') {
        return filteredArray.sort((a, b) => a.buyIn - b.buyIn)
      } else if (self.sortBy === 'BuyIn: High to Low') {
        return filteredArray.sort((a, b) => b.buyIn - a.buyIn)
      } else if (self.sortBy === 'Prize: High to Low') {
        return filteredArray.sort((a, b) => b.winAmount - a.winAmount)
      }
      // 'Time: Ascending'
      return filteredArray.sort((a, b) => a.startTime - b.startTime)
    }
  }))
  .views((self) => ({
    filter: (list: TourneyType[] = [], type?: number, onlyCompleted = false, lobbyType: LOBBY_TYPE = LOBBY_TYPE.TOURNEY): TourneyType[] => {

      const isFreeRolls = lobbyType === LOBBY_TYPE.PRACTICE_GAME

      const isGameTypeFilterEnabled = self.isGameTypeFilterEnabled
      const isFormatFilterEnabled = self.isFormatFilterEnabled
      const isCategoryFilterEnabled = self.isCategoryFilterEnabled
      const isFeaturedFilterEnabled = self.isFeaturedFilterEnabled
      const isMyTicketsFilterEnabled = self.isMyTicketsFilterEnabled
      const isHideSatellitesFilterEnabled = self.isHideSatellitesFilterEnabled
      const isBuyInFilterEnabled = self.isBuyInFilterEnabled
      const isSearchFilterEnabled = self.isSearchFilterEnabled

      const filteredList = list.filter((item) => {

        let isAllowed = true
        if (isAllowed && onlyCompleted) isAllowed = TOURNEY_LIST_STATUS.FINISHED === item.status || TOURNEY_LISTING_STATUS.FINISHED === item.status
        if (isAllowed && isGameTypeFilterEnabled && !onlyCompleted && !isFreeRolls) isAllowed = self.getGameTypeFilteredResult(item)
        if (isAllowed && isFormatFilterEnabled && !onlyCompleted && !isFreeRolls) isAllowed = self.getFormatFilteredResult(item)
        if (isAllowed && isCategoryFilterEnabled && !onlyCompleted) isAllowed = self.getCategoryFilteredResult(item)
        if (isAllowed && isFeaturedFilterEnabled) isAllowed = self.getFeaturedFilteredResult(item)
        if (isAllowed && isMyTicketsFilterEnabled) isAllowed = self.getMyTicketsFilteredResult(item)
        if (isAllowed && isHideSatellitesFilterEnabled && !isFreeRolls) isAllowed = self.getHideSatellitesFilteredResult(item)
        if (isAllowed && isBuyInFilterEnabled && !isFreeRolls) isAllowed = self.getBuyInFilteredResult(item)
        if (isAllowed && isSearchFilterEnabled) isAllowed = self.getSearchFilteredResult(item)
        if (isAllowed && !onlyCompleted && !isSearchFilterEnabled) isAllowed = TOURNEY_LIST_STATUS.FINISHED !== item.status && TOURNEY_LISTING_STATUS.FINISHED !== item.status
        return isAllowed
      })
      self.sortList(filteredList, onlyCompleted)
      return type
        ? filteredList.filter((item) => item.type?.includes(type) || item.tabs?.includes(type))
        : filteredList
    }
  }))
  .actions((self) => ({
    resetFilter: (): void => {
      Object.assign(self, defaultTourneyFilterValues)
    },

    applyFilter: (filterData: { [key: string]: string | boolean| number }): void => {
      Object.assign(self, filterData)
    }
  }))

export type TourneyListFilterType = Instance<typeof HomeTourneyFilterModel>

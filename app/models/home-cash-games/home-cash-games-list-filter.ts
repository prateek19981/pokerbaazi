import { types } from 'mobx-state-tree'
import { CASH_SORT_BY_ENUM, COIN_TYPE, GAME_ID, GAME_LIST_TYPE, LOBBY_ID } from '@constants'

export const filters = ['Texas', 'PLO', 'Super Hold\'em', 'Low', 'Mid', 'High']

const lowBlinds = { small: 5, big: 10 }
const midLowerBlinds = { small: 10, big: 20 }
const midUpperBlinds = { small: 100, big: 200 }
const highBlinds = { small: 200, big: 400 }

export const defaultFilterValues = {
  sortBy: CASH_SORT_BY_ENUM.PLAYERS_HIGH_TO_LOW,
  gameTypeTexas: false,
  gameTypePlo: false,
  bombPot: false,
  superHoldem: false,
  aof: false,
  flash: false,
  vip: false,
  blindsLow: false,
  blindsMid: false,
  blindsHigh: false,
  totalFilterCount: 0
}

export const HomeCashGamesListFilterModel = types
  .model('CashGamesGroupFilter', {
    sortBy: types.enumeration<CASH_SORT_BY_ENUM>(Object.values(CASH_SORT_BY_ENUM)),
    gameTypeTexas: false,
    gameTypePlo: false,
    bombPot: false,
    superHoldem: false,
    aof: false,
    vip: false,
    blindsLow: false,
    blindsMid: false,
    flash: false,
    blindsHigh: false,
    totalFilterCount: types.integer
  })
  .views((self) => ({
    get gameTypeCounter(): number {
      let counter = 0
      self.gameTypeTexas && counter++
      self.bombPot && counter++
      self.gameTypePlo && counter++
      self.flash && counter++
      self.superHoldem && counter++
      self.aof && counter++
      return counter
    },

    get blindsCounter(): number {
      let counter = 0
      self.blindsLow && counter++
      self.blindsMid && counter++
      self.blindsHigh && counter++
      self.vip && counter++
      return counter
    },

    getBlindsFilteredResult(item: CashGameGroupType): boolean {
      if (!self.blindsLow && !self.blindsMid && !self.blindsHigh && !self.vip) {
        return true
      }

      return (
        (self.blindsLow && item.smallBlind <= lowBlinds.small && item.bigBlind <= lowBlinds.big) ||
        (self.blindsMid &&
          item.smallBlind >= midLowerBlinds.small &&
          item.smallBlind <= midUpperBlinds.small &&
          item.bigBlind <= midUpperBlinds.big &&
          item.bigBlind >= midLowerBlinds.big) ||
        (self.blindsHigh && item.smallBlind >= highBlinds.small && item.bigBlind >= highBlinds.big) ||
        (self.vip && !!item.imageUrl)
      )
    },

    sortList(filteredArray: CashGameGroupType[]): CashGameGroupType[]  {
      if (self.sortBy === CASH_SORT_BY_ENUM.PLAYERS_HIGH_TO_LOW || filteredArray[0]?.coinType === COIN_TYPE.PRACTICE) {
        return filteredArray.sort((a, b) => b.playersCount + (b.flashItemPlayersCount || 0) - (a.playersCount + (a.flashItemPlayersCount || 0)))
      } else if (self.sortBy === CASH_SORT_BY_ENUM.PLAYERS_LOW_TO_HIGH) {
        return filteredArray.sort((a, b) => a.playersCount + (a.flashItemPlayersCount || 0) - (b.playersCount + (b.flashItemPlayersCount || 0)))
      } else if (self.sortBy === CASH_SORT_BY_ENUM.STAKES_LOW_TO_HIGH) {
        return filteredArray.sort((a, b) => a.bigBlind - b.bigBlind)
      } else if (self.sortBy === CASH_SORT_BY_ENUM.STAKES_HIGH_TO_LOW) {
        return filteredArray.sort((a, b) => b.bigBlind - a.bigBlind)
      }
      return filteredArray
    },

    getGameTypeFilteredResult(item: CashGameGroupType): boolean {
      return !!(
        (!self.gameTypePlo && !self.gameTypeTexas && !self.superHoldem && !self.aof && !self.bombPot) ||
        (self.gameTypeTexas && (item.gameId === GAME_ID.HOLD_EM || item.gameId === GAME_ID.TEXAS_SIX_PLUS)) ||
        (self.gameTypePlo && (item.gameId === GAME_ID.PLO_4 || item.gameId === GAME_ID.PLO_5 || item.gameId === GAME_ID.PLO_6)) ||
        (self.superHoldem && item.gameId === GAME_ID.SUPER_HOLD_EM) ||
        (self.aof && item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) ||
        (self.bombPot && item.isBombpot)
      )
    }
  }))
  .views((self) => ({
    get numberOfFilters(): number {
      return self.gameTypeCounter + self.blindsCounter
    },
    filter: (list: CashGameGroupType[] = [], flashList: CashGameGroupType[] = [], aofList: CashGameGroupType[] = []): CashGameGroupType[] =>
      [...flashList, ...aofList, ...list].filter((item) => {
        // what is use case of isAllowed?
        let isAllowed = self.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = !self.flash || item.gameType === GAME_LIST_TYPE.ZOOM_GAME
        return isAllowed || item.coinType === COIN_TYPE.PRACTICE
      })
  }))
  .actions((self) => ({
    setSortBy: (key: CASH_SORT_BY_ENUM): void => {
      self.sortBy = key
    },

    resetFilter: (): void => {
      Object.assign(self, defaultFilterValues)
    },

    applyFilter: (filter: { [key: string]: boolean }): void => {
      Object.assign(self, filter)
    }
  }))

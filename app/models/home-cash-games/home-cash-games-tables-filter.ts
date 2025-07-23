import { RIT_RUN_ID } from '@constants'
import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  headsUp: false,
  bombPot: false,
  runItTwice: false,
  runItTwicePlusOne: false,
  hideFullTables: false,
  turbo: false,
  evCashout: false
}

export const HomeCashGamesTablesFilterModel = types
  .model('HomeCashGamesTablesFilterModel')
  .props({
    headsUp: types.boolean,
    bombPot: types.boolean,
    runItTwice: types.boolean,
    runItTwicePlusOne: types.boolean,
    hideFullTables: types.boolean,
    turbo: types.boolean,
    evCashout: types.boolean
  })
  .actions(self => ({
    set: (key: string, value: boolean): void => {
      self[key] = value
    },

    sortList: (list: CashGameTableType[]): CashGameTableType[] => list?.slice().sort((minPlayer: CashGameTableType, maxPlayer: CashGameTableType) => maxPlayer.currentPlayersCount - minPlayer.currentPlayersCount) || [],

    setHeadsUp: (value: boolean): void => {
      self.headsUp = value
    },

    setTurbo: (value: boolean): void => {
      self.turbo = value
    },

    setRunItTwice: (value: boolean): void => {
      self.runItTwice = value
    },

    setRunItTwicePlusOne: (value: boolean): void => {
      self.runItTwicePlusOne = value
    },

    setEvCashout: (value: boolean): void => {
      self.evCashout = value
    },

    getHeadsUpFilteredResult: (item: CashGameTableType): boolean => item.maxPlayersCount === 2,

    getTurboFilteredResult: (item: CashGameTableType): boolean => item.isTurbo,

    getBombPotTablesFilteredResult: (item: CashGameTableType): boolean => item.isBombpot,

    getRunItTwiceFilteredResult: (item: CashGameTableType): boolean => ((item.runItTwice || item.isRit) && item.runId !== RIT_RUN_ID.RunItTwoPlusOne) || (item.iRitOptions?.length === 2 && item.iRitOptions?.includes(1)),

    getRunItTwicePlusOneFilteredResult: (item: CashGameTableType): boolean => (item.runId === RIT_RUN_ID.RunItTwoPlusOne && item.isRit) || (item.iRitOptions?.length === 2 && item.iRitOptions?.includes(2)),

    getEvCashoutFilteredResult: (item: CashGameTableType): boolean => item.isEVChopAllowed,

    getHideFullTablesFilteredResult: (item: CashGameTableType): boolean => item.currentPlayersCount !== item.maxPlayersCount

  }))

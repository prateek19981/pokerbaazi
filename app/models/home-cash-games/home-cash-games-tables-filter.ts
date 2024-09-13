import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  headsUp: false,
  bombPot: false,
  runItTwice: false,
  hideFullTables: false,
  turbo: false
}

export const HomeCashGamesTablesFilterModel = types
  .model('HomeCashGamesTablesFilterModel')
  .props({
    headsUp: types.boolean,
    bombPot: types.boolean,
    runItTwice: types.boolean,
    hideFullTables: types.boolean,
    turbo: types.boolean
  })
  .actions(self => ({
    set: (key, value) => {
      self[key] = value
    },

    sortList: (list) => list?.slice().sort((minPlayer, maxPlayer) => maxPlayer.currentPlayersCount - minPlayer.currentPlayersCount) || [],

    setHeadsUp: (value) => {
      self.headsUp = value
    },

    setTurbo: (value) => {
      self.turbo = value
    },

    setRunItTwice: (value) => {
      self.runItTwice = value
    },

    getHeadsUpFilteredResult: (item) => item.maxPlayersCount === 2,

    getTurboFilteredResult: (item) => item.isTurbo,

    getBombPotTablesFilteredResult: (item) => item.isBombpot,

    getRunItTwiceFilteredResult: (item) => item.runItTwice || item.isRit,

    getHideFullTablesFilteredResult: (item) => item.currentPlayersCount !== item.maxPlayersCount
  }))

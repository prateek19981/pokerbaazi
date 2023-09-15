import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  headsUp: false,
  runItTwice: false,
  hideFullTables: false,
  turbo: false,
}

export const HomeCashGamesTablesFilterModel = types
  .model('HomeCashGamesTablesFilterModel')
  .props({
    headsUp: types.boolean,
    runItTwice: types.boolean,
    hideFullTables: types.boolean,
    turbo: types.boolean,
  })
  .actions(self => ({
    set: (key, value) => {
      self[key] = value
    },

    sortList: (list) => {
      return list?.slice().sort((minPlayer, maxPlayer) => maxPlayer.currentPlayersCount - minPlayer.currentPlayersCount) || []
    },

    setHeadsUp: (value) => {
      self.headsUp = value
    },

    setTurbo: (value) => {
      self.turbo = value
    },

    setRunItTwice: (value) => {
      self.runItTwice = value
    },

    getHeadsUpFilteredResult: (item) => {
      return item.maxPlayersCount === 2
    },

    getTurboFilteredResult: (item) => {
      return item.isTurbo
    },

    getRunItTwiceFilteredResult: (item) => {
      return item.runItTwice || item.isRit
    },

    getHideFullTablesFilteredResult: (item) => {
      return item.currentPlayersCount !== item.maxPlayersCount
    },
  }))

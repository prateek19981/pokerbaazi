import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  headsUp: false,
  runItTwice: false,
  hideFullTables: false,
}

export const HomeCashGamesTablesFilterModel = types
  .model('HomeCashGamesTablesFilterModel')
  .props({
    headsUp: types.boolean,
    runItTwice: types.boolean,
    hideFullTables: types.boolean,
  })
  .actions(self => ({
    set: (key, value) => {
      self[key] = value
    },

    sortList: (list) => {
      return list.slice().sort((minPlayer, maxPlayer) => maxPlayer.currentPlayersCount - minPlayer.currentPlayersCount)
    },

    setHeadsUp: (value) => {
      self.headsUp = value
    },

    setRunItTwice: (value) => {
      self.runItTwice = value
    },

    setHideFullTables: (value) => {
      self.hideFullTables = value
    },

    getHeadsUpFilteredResult: (item) => {
      return item.maxPlayersCount === 2
    },

    getRunItTwiceFilteredResult: (item) => {
      return item.runItTwice
    },

    getHideFullTablesFilteredResult: (item) => {
      return item.currentPlayersCount !== item.maxPlayersCount
    },
  }))

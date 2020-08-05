import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  headsUp: false,
  runItTwice: false,
  hideFullTables: false,
}

/**
 * Cash games table filter model.
 */
export const CashGamesTableFilterModel = types
  .model('CashGamesTableFilter')
  .props({
    headsUp: types.boolean,
    runItTwice: types.boolean,
    hideFullTables: types.boolean,
  })
  .actions(self => ({
    set(key, value) {
      self[key] = value
    },

    setHeadsUp(value) {
      self.headsUp = value
    },

    setRunItTwice(value) {
      self.runItTwice = value
    },

    setHideFullTables(value) {
      self.hideFullTables = value
    },

    // TODO: Confirm this from Avneet/Nishant
    getHeadsUpFilteredResult(item) {
      return true
    },

    getRunItTwiceFilteredResult(item) {
      return item.runItTwice
    },

    getHideFullTablesFilteredResult(item) {
      return item.currentPlayersCount !== item.maxPlayersCount
    },
  }))

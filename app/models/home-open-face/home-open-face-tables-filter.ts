import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  headsUp: false,
  hideFullTables: false,
  hideEmptyTables: false,
}

const playerSortComparator = (a: OpenFaceItemType, b: OpenFaceItemType) => {

  if (b.playersCount === 0) return -1
  if (a.playersCount === 0) return 1

  if (b.playersCount > a.playersCount) {
    return -1
  } else if (a.playersCount > b.playersCount) {
    return 1
  } else {
    if (b.maxPlayers > a.maxPlayers) {
      return 1
    } else if (a.maxPlayers > b.maxPlayers) {
      return -1
    } else {
      return 0
    }
  }
}

export const HomeOpenFaceTablesFilterModel = types
  .model('HomeOpenFaceTablesFilterModel')
  .props({
    headsUp: types.boolean,
    hideFullTables: types.boolean,
    hideEmptyTables: types.boolean,
  })
  .views(self => ({
    sortTableList(filteredArray: OpenFaceItemType[]) {
      filteredArray.sort(playerSortComparator)

      // Functionality to put an empty table on top of the list, when all tables are full
      if (filteredArray?.length && filteredArray[0]?.playersCount === filteredArray[0]?.maxPlayers) {
        const emptyTableIndex = filteredArray.findIndex(table => (
          table.playersCount === 0
        ))
        if (emptyTableIndex > -1) {
          const emptyTableItem = filteredArray?.splice(emptyTableIndex, 1)
          filteredArray.unshift(...emptyTableItem)
        }
      }

      return filteredArray
    },
  }))
  .actions(self => ({
    set: (key, value) => {
      self[key] = value
    },
    getHeadsUpFilteredResult: (item: OpenFaceItemType) => {
      return item.maxPlayers === 2
    },
    getHideFullTablesFilteredResult: (item: OpenFaceItemType) => {
      return item.playersCount !== item.maxPlayers
    },
    getHideEmptyTablesFilteredResult: (item: OpenFaceItemType) => {
      return item.playersCount !== 0
    },
  }))

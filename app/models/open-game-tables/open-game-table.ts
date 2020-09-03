import { flow, getParent, Instance, types } from 'mobx-state-tree'
import { GameTableModel } from '../game-table'
import { GameTableModalsModel } from '../game-table-modals/game-table-modals'
import { RootStore, RootStoreModel } from '@models'
import { openGameTableActions } from './open-game-table.actions'
import { openGameTableViews } from './open-game-table.views'

/**
 * Active table information model.
 */
const ActiveTableInfoModel = types.model('ActiveTableInfo').props({
  tableId: '',
  tableIndex: 0,
})

export const OpenGameTableModel = types
  .model('OpenGameTable')
  .props({
    isTableLoading: true,
    // isSocketConnected: false,
    isTableDomReady: false,
    GameTables: types.map(GameTableModel),
    activeGameTableInfo: types.optional(ActiveTableInfoModel, {}),
    GameTableModal: types.optional(GameTableModalsModel, {}),
    openTables: types.optional(types.array(types.number), [1]),
    tableIds: types.optional(types.array(types.string), []),
  })
  .views(openGameTableViews)
  .actions(openGameTableActions)

/**
 * The OpenGameTable instance.
 */
export interface OpenGameTable extends Instance<typeof OpenGameTableModel> {}

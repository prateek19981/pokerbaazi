import { Instance, types } from 'mobx-state-tree'
import { GameTableModel } from '../poker-table-view'
import { GamePokerModalsModel } from '../poker-modals/poker-modals'
import { pokerTableTabsActions } from './poker-table-tabs.actions'
import { pokerTableTabsViews } from './poker-table-tabs.views'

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
    GamePokerModal: types.optional(GamePokerModalsModel, {}),
    openTables: types.optional(types.array(types.number), [1]),
    tableIds: types.optional(types.array(types.string), []),
  })
  .views(pokerTableTabsViews)
  .actions(pokerTableTabsActions)

/**
 * The OpenGameTable instance.
 */
export interface PokerTableTabs extends Instance<typeof OpenGameTableModel> {}

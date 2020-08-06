import { Instance, types } from 'mobx-state-tree'

export const TourneyTableModel = types.model('TourneyTable').props({
  currentPlayersCount: types.number,
  status: types.number,
  maxStake: types.number,
  minStake: types.number,
  tournamentId: types.number,
  tableId: types.number,
  tableName: types.string,
})

export interface TourneyTable extends Instance<typeof TourneyTableModel> {}

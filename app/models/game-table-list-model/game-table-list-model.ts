import { getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { GameTableModel } from '..'
import { Connector } from '../../services/old-connector'

/**
 * List of all game table model.
 */
export const GameTableListModel = types
  .model('GameTableListModel', {
    tables: types.array(GameTableModel),
  })
  .views(self => ({
    getTables() {
      return self.tables
    },
  }))
  .actions(self => {
    const connector = getEnv(self).Connector as Connector
    const enterRoom = session => {
      try {
        connector.initRequest(session)
      } catch (err) {
        console.error('Could not enterRoom: ', err)
      }
    }
    const leaveRoom = roomId => {
      try {
        connector.quitTableRequest(roomId)
      } catch (err) {
        console.error('Could not leaveRoom ', err)
      }
    }
    return { enterRoom, leaveRoom }
  })

type GameTableListModelType = Instance<typeof GameTableListModel>

export interface GameTableListModel extends GameTableListModelType {
}

type GameTableListModelSnapshotType = SnapshotOut<typeof GameTableListModel>

export interface GameTableListModelSnapshot extends GameTableListModelSnapshotType {
}

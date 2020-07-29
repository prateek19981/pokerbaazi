import { getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { GameTableModel } from '..'

/**
 * List of all game table model.
 */
export const GameTableListModel = types
  .model('GameTableListModel', {
    // gameTableModel: types.optional(types.array(GameTableModel), []),
  })
  .views(self => ({
    getRooms() {
      return self.gameTableModel
    },
  })) // eslint-disable-line @typescript-eslint/no-unused-vars
  .actions(self => {
    const connector = getEnv(self).Connector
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
  }) // eslint-disable-line @typescript-eslint/no-unused-vars

type GameTableListModelType = Instance<typeof GameTableListModel>

export interface GameTableListModel extends GameTableListModelType {
}

type GameTableListModelSnapshotType = SnapshotOut<typeof GameTableListModel>

export interface GameTableListModelSnapshot extends GameTableListModelSnapshotType {
}

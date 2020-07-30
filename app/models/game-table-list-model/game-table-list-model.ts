import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { Connector } from '../../services/old-connector'
import { GameTableModel } from '..'
import { instance } from '../game-table-model/game-table-model-instance'

/**
 * List of all game table model.
 */
export const GameTableListModel = types
  .model('GameTableListModel', {
    tables: types.optional(types.array(types.late(() => GameTableModel)), []),
  })
  .views(self => ({
    getTables() {
      return self.tables
    },
  }))
  .actions(self => {
    const connector = new Connector()
    const login = flow(function* () {
      connector.on('loginResponse', data => {
        console.log('logged in')
      })
      yield connector.loginRequest('sourav24', 'Test@123456')
    })
    const enterRoom = flow(function* (session) {
      self.tables.push(instance)
      try {
        yield connector.initRequest({}, 101875, 100, 1, 1)
      } catch (err) {
        console.error('Could not enterRoom: ', err)
      }
    })
    const leaveRoom = (roomId, index) => {
      try {
        connector.quitTableRequest(roomId)
        connector.disconnectGameSocket(index)
      } catch (err) {
        console.error('Could not leaveRoom ', err)
      }
    }
    return { enterRoom, leaveRoom, login }
  })

type GameTableListModelType = Instance<typeof GameTableListModel>

export interface GameTableListModel extends GameTableListModelType {
}

type GameTableListModelSnapshotType = SnapshotOut<typeof GameTableListModel>

export interface GameTableListModelSnapshot extends GameTableListModelSnapshotType {
}

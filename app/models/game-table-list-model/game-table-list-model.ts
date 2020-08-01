import { flow, getEnv, getParent, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { GameTableModel } from '..'
import { instance } from '../game-table-model/game-table-model-instance'

/**
 * List of all game table model.
 */
export const GameTableListModel = types
  .model('GameTableListModel', {
    tables: types.array(types.late(() => GameTableModel)),
    isLogin: types.boolean,
    alreadyOpenTables: types.array(types.number),
  })
  .views(self => ({
    getTables() {
      return self.tables
    },
  }))
  .actions(self => ({
    setLoginStatus(status) {
      self.isLogin = status
    },
    addTable(tableId) {
      self.alreadyOpenTables.push(tableId)
    },
  }))
  .actions(self => {
    const connector = getEnv(self).connector

    const login = flow(function* () {
      connector.on('loginResponse', data => {
        self.setLoginStatus(true)
        console.log('Logged in')
      })
      const sessionId = getParent(self).sessionId
      yield connector.loginRequest('User777', 'test123', sessionId)
    })

    const enterRoom = flow(function* (session, roomId, tournamentId, serverId, gameType) {
      self.tables.push(instance)
      try {
        yield connector.initRequest(session, roomId, tournamentId, serverId, gameType)
      } catch (err) {
        console.error('Could not enterRoom: ', err)
      }
    })
    const leaveRoom = (roomId, index) => {
      try {
        connector.quitTableRequest(roomId, index)
        self.setLoginStatus(false)
        self.alreadyOpenTables.length !== 0 && self.alreadyOpenTables.splice(index, 1)
        connector.disconnectGameSocket(index)
        console.log('Room left')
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

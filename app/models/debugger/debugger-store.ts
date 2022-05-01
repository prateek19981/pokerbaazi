import { types } from 'mobx-state-tree'

export const DebuggerModel = types
  .model('UserNotifications')
  .volatile(() => ({
    showNetworkLogs: false
  }))
  .actions((self) => ({

    setShowNetworkLogs: (value) => {
      if (self.showNetworkLogs !== value) self.showNetworkLogs = value
    }

  }))

export type DebuggerStoreType = typeof DebuggerModel.Type;

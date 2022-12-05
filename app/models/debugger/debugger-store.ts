import { types } from 'mobx-state-tree'

export const DebuggerModel = types
  .model('UserNotifications')
  .props({
    showDebugButton: true,
  })
  .volatile(() => ({
    showNetworkLogs: false,
    showDebugModal: false,
    showResourceUsageModal: false
  }))
  .actions((self) => ({

    setShowNetworkLogs: (value) => {
      if (self.showNetworkLogs !== value) self.showNetworkLogs = value
    },

    setShowDebugModal: (value) => {
      if (self.showDebugModal !== value) self.showDebugModal = value
    },

    toggleDebugButton: () => {
      self.showDebugButton = !self.showDebugButton
    },

    toggleShowResourceUsageModal: () => {
      self.showResourceUsageModal = !self.showResourceUsageModal
    }

  }))

import { types } from 'mobx-state-tree'
import { startNetworkLogging } from '@services'
import { Logger } from '@baazi-games/rn-services-logger'

export const DebuggerModel = types
  .model('DebuggerModel')
  .props({
    showDebugButton: true,
    networkLoggingEnabled: true,
    logsEnabled: false,
    tableLogsEnabled: false,
    storyBookEnabled: false,
  })
  .volatile(() => ({
    showNetworkLogs: false,
    showDebugModal: false,
    showResourceUsageModal: false
  }))
  .actions((self) => ({

    toggleNetworkLogging: () => {
      self.networkLoggingEnabled = !self.networkLoggingEnabled
      if (self.networkLoggingEnabled) {
        startNetworkLogging({ forceEnable: true })
      }
    },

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
    },

    toggleTableLogsEnabled: () => {
      self.tableLogsEnabled = !self.tableLogsEnabled
    },

    toggleLogsEnabled: () => {
      self.logsEnabled = !self.logsEnabled
      Logger.logsEnabled = self.logsEnabled
    },

    toggleStorybookEnabled: () => {
      self.storyBookEnabled = !self.storyBookEnabled
    },

  }))

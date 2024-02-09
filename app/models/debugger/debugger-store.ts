import { types } from 'mobx-state-tree'
import { startNetworkLogging } from '@services'
import { TABS_TYPE } from '@components'
import { Device, Logger } from '@utils'

export const DebuggerModel = types
  .model('DebuggerModel')
  .props({
    showDebugButton: true,
    showDebugInfo: false,
    networkLoggingEnabled: true,
    logsEnabled: false,
    storyBookEnabled: false,
    gameTableDebugEnabled: false,
    selectedTabsType: Device.isAndroid ? TABS_TYPE.REANIMATED : TABS_TYPE.REANIMATED_GESTURE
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

    toggleDebugInfo: () => {
      self.showDebugInfo = !self.showDebugInfo
    },

    toggleShowResourceUsageModal: () => {
      self.showResourceUsageModal = !self.showResourceUsageModal
    },

    toggleLogsEnabled: () => {
      self.logsEnabled = !self.logsEnabled
      Logger.setEnableLogs(self.logsEnabled)
    },

    toggleStorybookEnabled: () => {
      self.storyBookEnabled = !self.storyBookEnabled
    },

    toggleGameTableDebugEnabled: () => {
      self.gameTableDebugEnabled = !self.gameTableDebugEnabled
    },

    setSelectedTabsType: (value) => {
      if (self.selectedTabsType !== value) {
        self.selectedTabsType = value
      } else {
        self.selectedTabsType = TABS_TYPE.REANIMATED_GESTURE
      }
    },

  }))

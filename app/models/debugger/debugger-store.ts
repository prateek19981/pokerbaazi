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
    selectedTabsType: Device.isAndroid ? TABS_TYPE.REANIMATED : TABS_TYPE.REANIMATED_GESTURE,
    toggleMenuVisible: false,
    navigationMenuVisible: false,
    segmentsMenuVisible: false,
    customMenuVisible: false,
    cashGameEnvMenuVisible: false,
    tourneyEnvMenuVisible: false
  })
  .volatile(() => ({
    showNetworkLogs: false,
    showDebugModal: false,
    showResourceUsageModal: false
  }))
  .actions((self) => ({

    toggleNetworkLogging: (): void => {
      self.networkLoggingEnabled = !self.networkLoggingEnabled
      if (self.networkLoggingEnabled) {
        startNetworkLogging({ forceEnable: true })
      }
    },

    setShowNetworkLogs: (value: boolean): void => {
      if (self.showNetworkLogs !== value) self.showNetworkLogs = value
    },

    setShowDebugModal: (value: boolean): void => {
      if (self.showDebugModal !== value) self.showDebugModal = value
    },

    toggleDebugButton: (): void => {
      self.showDebugButton = !self.showDebugButton
    },

    toggleDebugInfo: (): void => {
      self.showDebugInfo = !self.showDebugInfo
    },

    toggleShowResourceUsageModal: (): void => {
      self.showResourceUsageModal = !self.showResourceUsageModal
    },

    toggleLogsEnabled: (): void => {
      self.logsEnabled = !self.logsEnabled
      Logger.setEnableLogs(self.logsEnabled)
    },

    toggleStorybookEnabled: (): void => {
      self.storyBookEnabled = !self.storyBookEnabled
    },

    toggleGameTableDebugEnabled: (): void => {
      self.gameTableDebugEnabled = !self.gameTableDebugEnabled
    },

    toggleToggleMenuVisible: (): void => {
      self.toggleMenuVisible = !self.toggleMenuVisible
    },

    toggleNavigationMenuVisible: (): void => {
      self.navigationMenuVisible = !self.navigationMenuVisible
    },

    toggleSegmentsMenuVisible: (): void => {
      self.segmentsMenuVisible = !self.segmentsMenuVisible
    },

    toggleCustomMenuVisible: (): void => {
      self.customMenuVisible = !self.customMenuVisible
    },

    toggleCashGameEnvMenuVisible: (): void => {
      self.cashGameEnvMenuVisible = !self.cashGameEnvMenuVisible
    },

    toggleTourneyEnvMenuVisible: (): void => {
      self.tourneyEnvMenuVisible = !self.tourneyEnvMenuVisible
    },

    setSelectedTabsType: (value: TABS_TYPE): void => {
      if (self.selectedTabsType !== value) {
        self.selectedTabsType = value
      } else {
        self.selectedTabsType = TABS_TYPE.REANIMATED_GESTURE
      }
    }

  }))

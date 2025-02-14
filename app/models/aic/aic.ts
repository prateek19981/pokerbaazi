import { types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions'

export const AICModel = types
  .model('AIC')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    showInviteModal: false
  }))
  .actions((self) => ({
    shouldShowInviteModal: (): void => {
      const aicInviteData = self.rootStore.AppStateStore.aicInviteData
      if (Object.keys(aicInviteData).length && aicInviteData?.active_member === true) self.showInviteModal = true
    },
    updateShowInviteModal: (value: boolean): void => {
      self.showInviteModal = value
    }
  }))

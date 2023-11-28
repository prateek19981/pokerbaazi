import { flow, types } from 'mobx-state-tree'
import { Api, ErrorHandler } from '@services'
import { assetsUpdatedTimestamp } from './last-updated-assets-config'
import { cashTableThemeNames } from './table-themes-assets-config'
import { AndroidUtils, Device, IOSUtils } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'

export const AppAssetsConfigData = {
  assetsUpdatedTimestamp,
  cashTableThemeNames
}

const assetsViews = (self) => ({
  get themeTabItems() {
    return [
      { key: 'classic', name: self.cashTableThemeNames?.theme1 || 'Classic', isActive: false },
      { key: 'modern', name: self.cashTableThemeNames?.theme2 || 'Vegas', isActive: false },
      { key: 'futuristic', name: self.cashTableThemeNames?.theme3 || 'Arena', isActive: false },
      { key: 'retro', name: self.cashTableThemeNames?.theme4 || 'Modern', isActive: false },
      { key: 'theme5', name: self.cashTableThemeNames?.theme5 || 'Space', isActive: false },
      { key: 'theme6', name: self.cashTableThemeNames?.theme6 || 'Zen Mode', isActive: false },
    ]
  }
})

const assetsActions = (self) => ({

  fetchAppAssetsConfig: flow(function* () {
    try {
      const response = yield Api.getRemoteAssetsConfig(Device.isRelease)
      const data = response?.msg
      if (data) {
        const { assetsUpdatedTimestamp, tableThemesConfig } = data

        if (assetsUpdatedTimestamp && String(self.assetsUpdatedTimestamp) !== String(assetsUpdatedTimestamp)) {
          self.rootStore.PokerShuffledStore.setShuffleLastUpdated(0)
          yield self.clearAssetsCache(assetsUpdatedTimestamp)
        }

        if (data.tableThemesConfig?.cashTableThemeNames) {
          self.cashTableThemeNames = tableThemesConfig.cashTableThemeNames
        }
      }
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAppAssetsConfigFailed', sentryLogText: 'getAppAssetsConfigFailed', noSnackbar: true })
    }
  }),

  clearAssetsCache: flow(function* (assetsUpdatedTimestamp) {
    try {
      if (Device.isAndroid) {
        yield AndroidUtils.clearCache()
      } else {
        yield IOSUtils.clearCache()
      }
      self.assetsUpdatedTimestamp = assetsUpdatedTimestamp
    } catch (err) {
      ErrorHandler.log(`clearAssetsCache error: ${err}`)
    }
  }),

})

export const AppAssetsConfigModel = types
  .model('AppAssetsConfig', {
    assetsUpdatedTimestamp: types.frozen<number>(AppAssetsConfigData.assetsUpdatedTimestamp),
    cashTableThemeNames: types.frozen<any>(AppAssetsConfigData.cashTableThemeNames)
  })
  .extend(withEnvironment)
  .extend(withRootStore)
  .views(assetsViews)
  .actions(assetsActions)

import { flow, types } from 'mobx-state-tree'
import { Api, Logger } from '@services'
import { AndroidUtils, Device, IOSUtils } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'

type CashTableThemeType = {
  theme1: string
  theme2: string
  theme3: string
  theme4: string
  theme5: string
  theme6: string
}

type CashTableThemeItem = {
  key: string
  name: string
  isActive: boolean
}

const cashTableThemeNames: CashTableThemeType = {
  theme1: 'Classic',
  theme2: 'Vegas',
  theme3: 'Arena',
  theme4: 'Modern',
  theme5: 'Space',
  theme6: 'Zen Mode'
}

export const AppAssetsConfigData = {
  assetsUpdatedTimestamp: 0,
  cashTableThemeNames
}

const assetsViews = (self) => ({
  get themeTabItems(): CashTableThemeItem[] {
    return [
      { key: 'classic', name: self.cashTableThemeNames?.theme1 || 'Classic', isActive: false },
      { key: 'modern', name: self.cashTableThemeNames?.theme2 || 'Vegas', isActive: false },
      { key: 'futuristic', name: self.cashTableThemeNames?.theme3 || 'Arena', isActive: false },
      { key: 'retro', name: self.cashTableThemeNames?.theme4 || 'Modern', isActive: false },
      { key: 'theme5', name: self.cashTableThemeNames?.theme5 || 'Space', isActive: false },
      { key: 'theme6', name: self.cashTableThemeNames?.theme6 || 'Zen Mode', isActive: false }
    ]
  }
})

const assetsActions = (self) => ({

  fetchAppAssetsConfig: flow(function *() {
    try {
      const response = yield Api.getRemoteAssetsConfig(Device.isRelease)
      const data = response?.msg
      if (data) {
        const { assetsUpdatedTimestamp, tableThemesConfig } = data

        if (assetsUpdatedTimestamp && String(self.assetsUpdatedTimestamp) !== String(assetsUpdatedTimestamp)) {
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

  clearAssetsCache: flow(function *(assetsUpdatedTimestamp) {
    try {
      if (Device.isAndroid) {
        yield AndroidUtils.clearCache()
      } else {
        yield IOSUtils.clearCache()
      }
      self.assetsUpdatedTimestamp = assetsUpdatedTimestamp
    } catch (err) {
      Logger.error(`clearAssetsCache error: ${err}`, err)
    }
  })

})

export const AppAssetsConfigModel = types
  .model('AppAssetsConfig', {
    assetsUpdatedTimestamp: types.frozen<number>(AppAssetsConfigData.assetsUpdatedTimestamp),
    cashTableThemeNames: types.frozen<CashTableThemeType>(AppAssetsConfigData.cashTableThemeNames)
  })
  .extend(withEnvironment)
  .extend(withRootStore)
  .views(assetsViews)
  .actions(assetsActions)

import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'

import { assetsUpdatedTimestamp } from './last-updated-assets-config'
import { cashTableThemeNames } from './table-themes-assets-config'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Logger } from '@baazi-games/rn-services-logger'
import { AndroidUtils, Device, IOSUtils } from '@utils'
import { withEnvironment } from '@models'

export const AppAssetsConfigData = {
  assetsUpdatedTimestamp,
  cashTableThemeNames
}

const assetsActions = (self) => ({

  fetchAppAssetsConfig: flow(function* () {
    try {
      const response = yield Api.getRemoteAssetsConfig()
      const data = response?.msg
      Logger.info('fetchAppAssetsConfig data', data)
      if (data) {
        const { assetsUpdatedTimestamp, tableThemesConfig } = data

        if (assetsUpdatedTimestamp) {
          yield self.clearCacheIfRequired(assetsUpdatedTimestamp)
        }

        if (data.tableThemesConfig?.cashTableThemeNames) {
          self.cashTableThemeNames = tableThemesConfig?.cashTableThemeNames
        }
      }
    } catch (err) {
      Sentry.log(`Fetch app assets config error: ${err}`)
    }
  }),

  clearCacheIfRequired: flow(function* (assetsUpdatedTimestamp) {
    Logger.info('clearCacheIfRequired')
    Logger.info('self.assetsUpdatedTimestamp', self.assetsUpdatedTimestamp)
    Logger.info('new assetsUpdatedTimestamp', assetsUpdatedTimestamp)
    try {
      if (String(self.assetsUpdatedTimestamp) !== String(assetsUpdatedTimestamp)) {
        Logger.info('NON MATCHING')
        if (Device.isAndroid) {
          yield AndroidUtils.clearCache()
          self.assetsUpdatedTimestamp = assetsUpdatedTimestamp
        } else {
          yield IOSUtils.clearCache()
          self.assetsUpdatedTimestamp = assetsUpdatedTimestamp
        }
      } else {
        Logger.info('MATCHING')
      }
    } catch (err) {
      Sentry.log(`clearCacheIfRequired error: ${err}`)
    }
  }),

})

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

export const AppAssetsConfigModel = types
  .model('AppAssetsConfig', {
    assetsUpdatedTimestamp: types.frozen<number>(AppAssetsConfigData.assetsUpdatedTimestamp),
    cashTableThemeNames: types.frozen<any>(AppAssetsConfigData.cashTableThemeNames)
  })
  .extend(withEnvironment)
  .extend(withRootStore)
  .actions(assetsActions)
  .views(assetsViews)

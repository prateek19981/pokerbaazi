import { types, flow } from 'mobx-state-tree'

import { Logger } from '@baazi-games/rn-services-logger'
import { DATE_FORMAT, Device, getFormattedDate, getMillis } from '@utils'
import { Api } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

export const AppBannersModel = types
  .model('AppBanners', {
    lastUpdatedBannerTimestamp: types.optional(types.number, 0),
    lastShownBannerTimestamp: types.optional(types.number, 0),
    timesBannerShown: types.optional(types.number, 0)
  })
  .extend(withRootStore)
  .volatile(() => ({
    homeScreenBanner: null,
    isVisible: false,
    isMinimised: false
  }))
  .actions((self) => ({
    setVisible: (visible: boolean): void => {
      self.isVisible = visible
    },
    toggleMinimise: (): void => {
      self.isMinimised = !self.isMinimised
    },
    showBanner: (resetCount = false, isMinimised = false): void => {
      self.lastShownBannerTimestamp = Date.now()
      self.timesBannerShown = resetCount ? 1 : self.timesBannerShown + 1
      self.isVisible = true
      self.isMinimised = isMinimised
    }
  }))
  .actions((self) => ({
    fetchAppBanners: flow(function *() {
      const payload = {
        app_type: [Device.appType, Device.defaultAppType],
        banner_category: 4
      }
      try {
        const response = yield Api.getAppBanner(payload)
        const homeScreenBanner = response?.msg?.homescreenBanner
        if (homeScreenBanner?.lastUpdatedTimestamp) {
          self.homeScreenBanner = homeScreenBanner

          if (self.rootStore.AppStaticConfigStore.playStoreHideDetails) return

          const lastUpdatedTimestamp = Number(getMillis(homeScreenBanner.lastUpdatedTimestamp, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))
          const bannerMaxTimesAllowed = self.rootStore.AppStaticConfigStore.homeConfig?.maxTimesBannerShouldShow || 3

          if (self.lastUpdatedBannerTimestamp !== lastUpdatedTimestamp) {
            self.lastUpdatedBannerTimestamp = lastUpdatedTimestamp
            self.showBanner(true, true)
          } else if (getFormattedDate(Date.now()) !== getFormattedDate(self.lastShownBannerTimestamp)) {
            self.showBanner(true, true)
          } else if (self.timesBannerShown < bannerMaxTimesAllowed) {
            self.showBanner(false, true)
          }
        }
      } catch (error) {
        Logger.error(`AppBanners::fetchAppBanners - error: ${error}`, error)
      }
    })
  }))
